import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@/providers/theme-provider";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { RequireAuth } from "@/components/auth/require-auth";
import { LoginForm } from "@/components/auth/login-form";
import LandingPage from "@/app/(marketing)/page";
import PricingPage from "@/app/(marketing)/pricing/page";
import InterviewsPage from "@/app/(dashboard)/interviews/page";
import PracticePage from "@/app/(dashboard)/practice/page";
import ResumePage from "@/app/(dashboard)/resume/page";
import SettingsPage from "@/app/(dashboard)/settings/page";
import InterviewSessionPage from "@/app/(interview)/session/[sessionId]/page";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { FreezeRecoveryCue } from "@/components/interview/freeze-recovery-cue";
import { setAuthSession, clearAuthSession, getStoredUser } from "@/lib/auth-storage";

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

const mockGetSession = vi.fn();
const mockSubmitAnswer = vi.fn();
const mockCreateSession = vi.fn();

vi.mock("@/features/backend/api", () => ({
  getSession: (...args: unknown[]) => mockGetSession(...args),
  submitAnswer: (...args: unknown[]) => mockSubmitAnswer(...args),
  createSession: (...args: unknown[]) => mockCreateSession(...args),
  generateReport: vi.fn(),
  getReport: vi.fn(),
  loginUser: vi.fn(),
  registerCandidate: vi.fn(),
  submitSystemDesign: vi.fn(),
}));

vi.mock("@/features/realtime/hooks/useLiveAudioAnalytics", () => ({
  useLiveAudioAnalytics: () => ({
    metrics: null,
    wsState: "connected",
    liveActive: false,
    startLiveAnalytics: vi.fn(),
    stopLiveAnalytics: vi.fn(),
    pushTranscriptDraft: vi.fn(),
    pushTranscriptFinal: vi.fn(),
  }),
}));

describe("InterviewLab UI Suite", () => {
  beforeEach(() => {
    localStorage.clear();
    clearAuthSession();
    mockPush.mockReset();
    mockReplace.mockReset();
    mockGetSession.mockReset();
    mockSubmitAnswer.mockReset();
    mockCreateSession.mockReset();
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

  it("TranscriptPanel renders empty state cleanly when no entries exist", () => {
    render(<TranscriptPanel entries={[]} />);
    expect(
      screen.getByText(/Transcript entries will stream here/i)
    ).toBeInTheDocument();
  });

  it("SettingsPage pre-fills stored user profile and updates theme", () => {
    setAuthSession("tok-123", {
      id: "u1",
      email: "alex@interviewlab.ai",
      role: "candidate",
      profile: {
        firstName: "Alex",
        lastName: "Rivera",
        targetRole: null,
      },
    });

    render(
      <ThemeProvider>
        <SettingsPage />
      </ThemeProvider>
    );

    expect(screen.getByDisplayValue("Alex Rivera")).toBeInTheDocument();
    expect(screen.getByDisplayValue("alex@interviewlab.ai")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: "Jordan Lee" },
    });
    fireEvent.change(screen.getByLabelText(/Target Role/i), {
      target: { value: "Staff Engineer" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save profile/i }));

    expect(screen.getByText(/Saved to workspace/i)).toBeInTheDocument();
    expect(getStoredUser()?.profile?.firstName).toBe("Jordan");
    expect(getStoredUser()?.profile?.lastName).toBe("Lee");
    expect(getStoredUser()?.profile?.targetRole).toBe("Staff Engineer");
  });

  it("RequireAuth redirects when unauthenticated and renders children when authenticated", async () => {
    const { unmount } = render(
      <RequireAuth>
        <div>Protected Studio</div>
      </RequireAuth>
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/login?next=%2Fdashboard");
    });
    expect(screen.queryByText("Protected Studio")).not.toBeInTheDocument();
    unmount();

    setAuthSession("tok-999", {
      id: "u1",
      email: "user@interviewlab.ai",
      role: "candidate",
    });

    render(
      <RequireAuth>
        <div>Protected Studio</div>
      </RequireAuth>
    );
    await waitFor(() => {
      expect(screen.getByText("Protected Studio")).toBeInTheDocument();
    });
  });

  it("LoginForm toggles password visibility", () => {
    render(<LoginForm />);
    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    fireEvent.click(screen.getByRole("button", { name: /Show password/i }));
    expect(passwordInput.type).toBe("text");
  });

  it("PracticePage switches focus tracks and launches a session", async () => {
    mockCreateSession.mockResolvedValue({ id: "new-sess-42" });

    render(<PracticePage />);

    fireEvent.click(screen.getByRole("button", { name: /System Design/i }));
    expect(
      (screen.getByLabelText(/Session title/i) as HTMLInputElement).value
    ).toBe("Distributed system design round");

    fireEvent.click(screen.getByRole("button", { name: /Initialize session/i }));

    await waitFor(() => {
      expect(mockCreateSession).toHaveBeenCalledWith({
        title: "Distributed system design round",
        targetRole: "Backend Engineer",
      });
      expect(mockPush).toHaveBeenCalledWith("/session/new-sess-42");
    });
  });

  it("InterviewSessionPage renders WS/Mic indicators and submits typed answer", async () => {
    mockGetSession.mockResolvedValue({
      id: "sess-1",
      title: "System Design",
      targetRole: "Staff Backend Engineer",
      status: "ACTIVE",
      questions: [
        {
          id: "q1",
          questionText: "Design a distributed rate limiter.",
          orderIndex: 1,
          category: "system_design",
          difficulty: "hard",
          answer: null,
        },
      ],
    });
    mockSubmitAnswer.mockResolvedValue({
      answer: { id: "a1", transcriptText: "Token bucket in Redis." },
      agent: {
        evaluation: { score: 90, feedback: "Solid Redis Lua atomicity explanation." },
        next_question: null,
        session_complete: false,
      },
      realTimeMetrics: { currentWPM: 135, fillerWords: 1, hesitationSpikes: 0 },
    });

    render(
      <ThemeProvider>
        <InterviewSessionPage />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(
        screen.getAllByText("Design a distributed rate limiter.").length
      ).toBeGreaterThan(0);
    });

    expect(screen.getByText(/WS connected/i)).toBeInTheDocument();
    expect(screen.getByText(/MIC STANDBY/i)).toBeInTheDocument();

    const textarea = screen.getByPlaceholderText(/Type your response/i);
    fireEvent.change(textarea, { target: { value: "Token bucket in Redis." } });
    fireEvent.click(screen.getByRole("button", { name: /Submit answer/i }));

    await waitFor(() => {
      expect(mockSubmitAnswer).toHaveBeenCalledWith("q1", {
        transcriptText: "Token bucket in Redis.",
        audioBlob: undefined,
        durationSeconds: undefined,
      });
    });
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
