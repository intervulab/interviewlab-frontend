import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "@/providers/theme-provider";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import LandingPage from "@/app/(marketing)/page";
import PricingPage from "@/app/(marketing)/pricing/page";
import LoginPage from "@/app/(auth)/login/page";
import InterviewsPage from "@/app/(dashboard)/interviews/page";
import PracticePage from "@/app/(dashboard)/practice/page";
import ResumePage from "@/app/(dashboard)/resume/page";
import SettingsPage from "@/app/(dashboard)/settings/page";
import InterviewSessionPage from "@/app/(interview)/session/[sessionId]/page";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { FreezeRecoveryCue } from "@/components/interview/freeze-recovery-cue";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useParams: () => ({ sessionId: "sess-1", id: "sess-1" }),
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

describe("InterviewLab UI Suite", () => {
  beforeEach(() => {
    localStorage.clear();
    mockPush.mockReset();
    document.documentElement.className = "";
    document.documentElement.removeAttribute("data-theme");
  });

  it("ThemeProvider and ThemeToggle synchronize data-theme and .dark class", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    const toggle = screen.getByRole("button", { name: /switch theme/i });
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    fireEvent.click(toggle);
    expect(document.documentElement.getAttribute("data-theme")).toBe("system");
  });

  it("LandingPage renders studio preview modes and switches interactively", () => {
    render(
      <ThemeProvider>
        <LandingPage />
      </ThemeProvider>
    );

    expect(
      screen.getByText(/Practice under real pressure\./i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Multi-Agent Debate/i }));
    expect(
      screen.getByText(/Component 4 · LangGraph Engine/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /System Design Canvas/i }));
    expect(
      screen.getByText(/Component 2 · Topology Evaluator/i)
    ).toBeInTheDocument();
  });

  it("PricingPage switches monthly and annual billing and toggles FAQ", () => {
    render(
      <ThemeProvider>
        <PricingPage />
      </ThemeProvider>
    );

    expect(screen.getByText("$19")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Annual/i }));
    expect(screen.getByText("$15")).toBeInTheDocument();

    const secondFaq = screen.getByRole("button", {
      name: /What interview types are supported\?/i,
    });
    fireEvent.click(secondFaq);
    expect(
      screen.getByText(/Behavioral, Technical \(DSA\), System Design/i)
    ).toBeInTheDocument();
  });

  it("InterviewsPage filters update empty-state copy", () => {
    render(<InterviewsPage />);

    expect(
      screen.getByText(/No interview sessions recorded yet/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "System Design" }));
    expect(
      screen.getByText(/No system design sessions match your filter/i)
    ).toBeInTheDocument();
  });

  it("ResumePage validates file extension and size and renders selected file", () => {
    render(<ResumePage />);

    const input = screen.getByLabelText(/Upload resume file/i) as HTMLInputElement;

    const badFile = new File(["hello"], "notes.txt", { type: "text/plain" });
    fireEvent.change(input, { target: { files: [badFile] } });
    expect(screen.getByRole("alert")).toHaveTextContent(/Unsupported format/i);

    const oversizedFile = new File(["x"], "huge.pdf", { type: "application/pdf" });
    Object.defineProperty(oversizedFile, "size", { value: 11 * 1024 * 1024 });
    fireEvent.change(input, { target: { files: [oversizedFile] } });
    expect(screen.getByRole("alert")).toHaveTextContent(/exceeds 10MB limit/i);

    const validFile = new File(["%PDF-1.4"], "alex-resume.pdf", {
      type: "application/pdf",
    });
    fireEvent.change(input, { target: { files: [validFile] } });
    expect(screen.getByText("alex-resume.pdf")).toBeInTheDocument();
    expect(screen.getByText(/Ready/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Remove selected resume/i }));
    expect(screen.queryByText("alex-resume.pdf")).not.toBeInTheDocument();
  });

  it("SettingsPage updates profile preferences and switches theme", () => {
    render(
      <ThemeProvider>
        <SettingsPage />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: "Jordan Lee" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save profile/i }));
    expect(screen.getByText(/Preferences saved/i)).toBeInTheDocument();
  });

  it("LoginPage toggles password visibility", () => {
    render(<LoginPage />);
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    fireEvent.click(screen.getByRole("button", { name: /Show password/i }));
    expect(passwordInput.type).toBe("text");
  });

  it("PracticePage switches focus tracks and launches a session", () => {
    render(<PracticePage />);

    fireEvent.click(screen.getByRole("button", { name: /System Design/i }));
    expect(
      (screen.getByLabelText(/Session title/i) as HTMLInputElement).value
    ).toBe("Distributed system design round");

    fireEvent.click(screen.getByRole("button", { name: /Initialize session/i }));
    expect(mockPush).toHaveBeenCalledWith("/session/system_design-demo");
  });

  it("InterviewSessionPage renders mic indicators and interactive controls", () => {
    render(
      <ThemeProvider>
        <InterviewSessionPage />
      </ThemeProvider>
    );

    expect(screen.getByText(/MIC ACTIVE/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Mute microphone/i }));
    expect(screen.getByText(/MIC MUTED/i)).toBeInTheDocument();
  });

  it("Interview HUD, TranscriptPanel, AudioWaveform, and FreezeRecoveryCue render cleanly", () => {
    const onHint = vi.fn();
    render(
      <div>
        <SpeechMetricsHud
          wpm={142}
          fillerWordPercent={1.5}
          hesitationScore={10}
          confidenceScore={88}
        />
        <TranscriptPanel
          entries={[
            {
              id: "1",
              speaker: "ai",
              text: "Walk me through your cache eviction policy.",
              isFinal: true,
            },
            {
              id: "2",
              speaker: "candidate",
              text: "I would combine LRU with probabilistic TTL jitter.",
              isFinal: true,
            },
          ]}
        />
        <AudioWaveform isListening={true} barCount={12} />
        <FreezeRecoveryCue isActive={true} onActionClick={onHint} />
      </div>
    );

    expect(screen.getByText("142")).toBeInTheDocument();
    expect(screen.getByText("1.5%")).toBeInTheDocument();
    expect(screen.getByText("88%")).toBeInTheDocument();
    expect(
      screen.getByText("Walk me through your cache eviction policy.")
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("Active audio waveform")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Request a hint/i }));
    expect(onHint).toHaveBeenCalledTimes(1);
  });
});
