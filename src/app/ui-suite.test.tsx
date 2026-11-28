import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@/providers/theme-provider";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import LandingPage from "@/app/(marketing)/page";
import PricingPage from "@/app/(marketing)/pricing/page";
import LoginPage from "@/app/(auth)/login/page";
import RegisterPage from "@/app/(auth)/register/page";
import DashboardPage from "@/app/(dashboard)/dashboard/page";
import PassportPage from "@/app/(dashboard)/passport/page";
import InterviewsPage from "@/app/(dashboard)/interviews/page";
import InterviewReportPage from "@/app/(dashboard)/interviews/[id]/report/page";
import PracticePage from "@/app/(dashboard)/practice/page";
import ResumePage from "@/app/(dashboard)/resume/page";
import SettingsPage from "@/app/(dashboard)/settings/page";
import InterviewSessionPage from "@/app/(interview)/session/[sessionId]/page";
import CanvasPage from "@/app/(interview)/session/[sessionId]/canvas/page";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { FreezeRecoveryCue } from "@/components/interview/freeze-recovery-cue";
import { TrajectoryChart } from "@/components/shared/telemetry-charts";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { AuthGuard } from "@/components/auth/auth-guard";
import {
  clearUserSession,
  createUserSession,
  getSessionUser,
  isSessionActive,
} from "@/lib/session";

const mockPush = vi.fn();
const mockReplace = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useParams: () => ({ sessionId: "sess-1", id: "sess-1" }),
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  }),
  useSearchParams: () => new URLSearchParams(),
}));

describe("InterviewLab UI Suite", () => {
  beforeEach(() => {
    localStorage.clear();
    clearUserSession();
    mockPush.mockReset();
    mockReplace.mockReset();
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

  it("DashboardPage renders readiness trajectory and toggles pacing view", () => {
    render(<DashboardPage />);
    expect(screen.getByText(/Readiness & Acoustic Trajectory/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Overall Score trajectory chart/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /WPM Pacing/i }));
    expect(screen.getByLabelText(/Speaking Pace \(WPM\) trajectory chart/i)).toBeInTheDocument();
  });

  it("PassportPage switches role presets and toggles empty baseline", () => {
    render(<PassportPage />);
    expect(screen.getByText(/Top 11% Cohort/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Staff Systems · L6/i }));
    expect(screen.getByText(/Top 6% Cohort/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Empty Baseline/i }));
    expect(screen.getByText(/Awaiting session telemetry/i)).toBeInTheDocument();
  });

  it("InterviewsPage loads sample sessions and filters by track and search", () => {
    render(<InterviewsPage />);
    fireEvent.click(screen.getByRole("button", { name: /Load sample sessions/i }));
    expect(screen.getByText(/Multi-Region Distributed Rate Limiter/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Behavioral" }));
    expect(screen.getByText(/Incident Postmortem & Cross-Team Ownership/i)).toBeInTheDocument();
    expect(screen.queryByText(/Multi-Region Distributed Rate Limiter/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    fireEvent.change(screen.getByPlaceholderText(/Filter by role or title/i), {
      target: { value: "nonexistent-xyz" },
    });
    expect(screen.getByText(/No sessions match your filter/i)).toBeInTheDocument();
  });

  it("InterviewReportPage renders scores, debate log, and exports telemetry", () => {
    render(<InterviewReportPage />);
    expect(screen.getByText(/89 \/ 100/)).toBeInTheDocument();
    expect(screen.getByText(/Strong Hire/i)).toBeInTheDocument();
    expect(screen.getByText("Devil's Advocate")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Export JSON/i }));
    expect(screen.getByText(/Telemetry exported/i)).toBeInTheDocument();
  });

  it("InterviewSessionPage submits candidate response into live transcript", () => {
    render(
      <ThemeProvider>
        <InterviewSessionPage />
      </ThemeProvider>
    );

    const input = screen.getByPlaceholderText(/Type an answer or speak into mic/i);
    fireEvent.change(input, { target: { value: "We enforce sliding window counters in Redis." } });
    fireEvent.click(screen.getByRole("button", { name: /Send response/i }));

    expect(screen.getByText("We enforce sliding window counters in Redis.")).toBeInTheDocument();
  });

  it("CanvasPage adds nodes, clears canvas, and reloads blueprint", () => {
    render(<CanvasPage />);
    expect(screen.getByText("Edge CDN", { selector: "p" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Message Queue/i }));
    expect(screen.getByText("Message Queue", { selector: "p" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Clear canvas/i }));
    expect(screen.getByText(/System Design Workspace/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Load Rate Limiter Blueprint/i }));
    expect(screen.getByText("Edge CDN", { selector: "p" })).toBeInTheDocument();
  });

  it("TrajectoryChart handles empty data and renders unique gradient IDs for dual charts", () => {
    const { container } = render(
      <div>
        <TrajectoryChart data={[]} primaryLabel="Empty Series" />
        <TrajectoryChart
          data={[
            { label: "00:00", primary: 132, secondary: 84 },
            { label: "07:00", primary: 145, secondary: 92 },
          ]}
          primaryLabel="Speaking Pace (WPM)"
          secondaryLabel="Confidence (%)"
          minVal={100}
          maxVal={165}
          secondaryMinVal={65}
          secondaryMaxVal={100}
          primaryUnit=" WPM"
          secondaryUnit="%"
        />
      </div>
    );

    expect(screen.getByText(/No telemetry points available/i)).toBeInTheDocument();
    expect(screen.getByText("145 WPM")).toBeInTheDocument();
    expect(screen.getByText("92%")).toBeInTheDocument();
    expect(container.querySelectorAll("linearGradient")).toHaveLength(1);
  });

  it("Header opens Quick Jump dialog and filters actions", () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /Open quick jump/i }));
    const dialog = screen.getByRole("dialog", { name: /Quick jump palette/i });
    expect(dialog).toBeInTheDocument();

    const search = screen.getByPlaceholderText(/Jump to studio/i);
    fireEvent.change(search, { target: { value: "Canvas" } });
    fireEvent.keyDown(search, { key: "Enter" });
    expect(mockPush).toHaveBeenCalledWith("/session/sys-design-04/canvas");
  });

  it("AuthGuard blocks unauthenticated visitors and renders workspace once signed in", async () => {
    render(
      <AuthGuard>
        <div>Protected Studio Content</div>
      </AuthGuard>
    );

    expect(screen.queryByText("Protected Studio Content")).not.toBeInTheDocument();
    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/login?next=%2Fdashboard");
    });

    createUserSession({
      name: "Priya Nair",
      email: "priya@example.com",
      targetRole: "Staff Backend Engineer",
    });

    render(
      <AuthGuard>
        <div>Protected Studio Content</div>
      </AuthGuard>
    );

    await waitFor(() => {
      expect(screen.getByText("Protected Studio Content")).toBeInTheDocument();
    });
  });

  it("LoginPage establishes session via email submit or 1-Click Demo Candidate", () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "ada@interviewlab.dev" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "securepass123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^Sign in$/i }));

    expect(isSessionActive()).toBe(true);
    expect(getSessionUser()?.email).toBe("ada@interviewlab.dev");
    expect(mockPush).toHaveBeenCalledWith("/dashboard");

    clearUserSession();
    mockPush.mockReset();

    fireEvent.click(
      screen.getByRole("button", { name: /Sign in as Demo Candidate \(1-Click\)/i })
    );
    expect(isSessionActive()).toBe(true);
    expect(getSessionUser()?.isDemo).toBe(true);
    expect(mockPush).toHaveBeenCalledWith("/dashboard");
  });

  it("RegisterPage creates a session with target role and navigates to workspace", () => {
    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Rohan Mehta" },
    });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "rohan@acme.io" },
    });
    fireEvent.change(screen.getByLabelText("Target engineering role"), {
      target: { value: "Principal Platform Engineer" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "hunter2secret" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Create account/i }));

    expect(isSessionActive()).toBe(true);
    expect(getSessionUser()).toMatchObject({
      name: "Rohan Mehta",
      email: "rohan@acme.io",
      targetRole: "Principal Platform Engineer",
    });
    expect(mockPush).toHaveBeenCalledWith("/practice");
  });

  it("Sidebar shows active candidate profile and signs out cleanly", async () => {
    createUserSession({
      name: "Jordan Lee",
      email: "jordan@studio.dev",
      targetRole: "Staff SRE",
    });

    render(<Sidebar />);

    await waitFor(() => {
      expect(screen.getByText("Jordan Lee")).toBeInTheDocument();
      expect(screen.getByText("Staff SRE")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Sign out/i }));
    expect(isSessionActive()).toBe(false);
    expect(mockPush).toHaveBeenCalledWith("/login");
  });
});
