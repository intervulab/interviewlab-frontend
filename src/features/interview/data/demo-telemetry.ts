export type InterviewTrackId = "system_design" | "technical" | "behavioral" | "hr";

export interface SampleSessionRecord {
  id: string;
  title: string;
  track: "System Design" | "Technical" | "Behavioral" | "HR";
  trackId: InterviewTrackId;
  role: string;
  difficulty: string;
  dateLabel: string;
  durationMins: number;
  overallScore: number;
  signal: "Strong Hire" | "Hire" | "Lean Hire";
  wpm: number;
  fillerPercent: number;
  clarity: number;
  hesitationEvents: number;
  confidence: number;
  summary: string;
}

export interface AgentDebateEntry {
  agent: "Principal Interviewer" | "Devil's Advocate" | "Rubric Grader";
  roleColor: "cyan" | "magenta" | "accent";
  timestamp: string;
  note: string;
}

export interface QuestionEvaluation {
  index: number;
  prompt: string;
  candidateExcerpt: string;
  score: number;
  wpm: number;
  fillers: number;
  hesitationSpike: string;
  skepticProbe: string;
  coachRewrite: string;
}

export interface PassportProfilePreset {
  id: "backend" | "staff" | "ml";
  label: string;
  tier: string;
  calibratedSessions: number;
  percentile: string;
  scores: number[];
  benchmark: number[];
}

export const SAMPLE_SESSIONS: SampleSessionRecord[] = [
  {
    id: "sys-design-04",
    title: "Multi-Region Distributed Rate Limiter",
    track: "System Design",
    trackId: "system_design",
    role: "Senior Backend Engineer · L5",
    difficulty: "Senior Bar",
    dateLabel: "2 hours ago",
    durationMins: 42,
    overallScore: 89,
    signal: "Strong Hire",
    wpm: 142,
    fillerPercent: 0.8,
    clarity: 94,
    hesitationEvents: 2,
    confidence: 91,
    summary:
      "Strong Redis Lua token-bucket formulation and clear partition-tolerance trade-offs under edge clock skew.",
  },
  {
    id: "tech-dsa-09",
    title: "Streaming Top-K & Lock-Free Ring Buffers",
    track: "Technical",
    trackId: "technical",
    role: "Systems Engineer · L5",
    difficulty: "Senior Bar",
    dateLabel: "Yesterday",
    durationMins: 38,
    overallScore: 84,
    signal: "Hire",
    wpm: 136,
    fillerPercent: 1.3,
    clarity: 90,
    hesitationEvents: 3,
    confidence: 86,
    summary:
      "Accurate Count-Min Sketch memory bounds; hesitation spike occurred when defending false-positive decay.",
  },
  {
    id: "behav-star-02",
    title: "Incident Postmortem & Cross-Team Ownership",
    track: "Behavioral",
    trackId: "behavioral",
    role: "Staff Engineer · L6",
    difficulty: "Staff / Principal",
    dateLabel: "3 days ago",
    durationMins: 29,
    overallScore: 87,
    signal: "Strong Hire",
    wpm: 148,
    fillerPercent: 0.6,
    clarity: 95,
    hesitationEvents: 1,
    confidence: 92,
    summary:
      "Tight STAR framing with quantified MTTR reduction (-64%) and crisp stakeholder conflict resolution.",
  },
  {
    id: "hr-align-01",
    title: "Hiring Manager Scope & Compensation Calibration",
    track: "HR",
    trackId: "hr",
    role: "Senior Backend Engineer · L5",
    difficulty: "Standard",
    dateLabel: "6 days ago",
    durationMins: 21,
    overallScore: 82,
    signal: "Hire",
    wpm: 131,
    fillerPercent: 1.7,
    clarity: 88,
    hesitationEvents: 2,
    confidence: 84,
    summary:
      "Clear career narrative; tighten scope transition examples when articulating cross-org influence.",
  },
];

export const READINESS_TRAJECTORY = [
  { label: "R1", score: 71, wpm: 118, clarity: 79 },
  { label: "R2", score: 75, wpm: 126, clarity: 83 },
  { label: "R3", score: 79, wpm: 134, clarity: 86 },
  { label: "R4", score: 82, wpm: 131, clarity: 88 },
  { label: "R5", score: 86, wpm: 144, clarity: 92 },
  { label: "R6", score: 89, wpm: 142, clarity: 94 },
];

export const SESSION_SPEECH_TIMELINE = [
  { label: "00:00", wpm: 128, confidence: 81 },
  { label: "07:00", wpm: 139, confidence: 86 },
  { label: "14:00", wpm: 152, confidence: 84 },
  { label: "21:00", wpm: 134, confidence: 78 },
  { label: "28:00", wpm: 144, confidence: 90 },
  { label: "35:00", wpm: 141, confidence: 93 },
  { label: "42:00", wpm: 145, confidence: 94 },
];

export const AGENT_DEBATE_LOG: AgentDebateEntry[] = [
  {
    agent: "Principal Interviewer",
    roleColor: "cyan",
    timestamp: "04:12",
    note: "Candidate proposed regional Redis clusters with token-bucket Lua scripts. Baseline architecture is sound.",
  },
  {
    agent: "Devil's Advocate",
    roleColor: "magenta",
    timestamp: "04:14",
    note: "Challenge injected: Redis failover introduces split-brain quota drift under 40k RPS burst. Probe AP vs CP choice.",
  },
  {
    agent: "Rubric Grader",
    roleColor: "accent",
    timestamp: "04:15",
    note: "Candidate pivoted cleanly to bounded local-token leasing + gossip reconciliation. Awarded 91/100 on Fault Tolerance.",
  },
];

export const REPORT_QUESTIONS: QuestionEvaluation[] = [
  {
    index: 1,
    prompt: "How would you design a distributed rate limiter across multi-region edge POPs?",
    candidateExcerpt:
      "I would deploy stateless edge enforcers backed by regional Redis clusters executing atomic token-bucket Lua scripts, with async CRDT quota sync across regions.",
    score: 92,
    wpm: 141,
    fillers: 1,
    hesitationSpike: "None detected",
    skepticProbe: "What happens to tail latency when cross-AZ Redis replication lags by 120ms?",
    coachRewrite:
      "Lead immediately with the p99 latency budget (<5ms local check vs async global sync) before naming Redis so interviewers see constraints-first thinking.",
  },
  {
    index: 2,
    prompt: "How do you handle split-brain behavior during a network partition?",
    candidateExcerpt:
      "During a partition, I prefer fail-open with bounded local memory token leases per edge node so legitimate traffic isn't dropped, reconciling over-allocation post-heal.",
    score: 88,
    wpm: 146,
    fillers: 2,
    hesitationSpike: "0.9s pause at 21:14 (MFCC dip)",
    skepticProbe: "Under a coordinated credential-stuffing attack during partition, doesn't fail-open amplify abuse?",
    coachRewrite:
      "Pair fail-open with a dynamic fallback circuit breaker (per-POP hard cap + anomaly rate alarm) to neutralize abuse amplification.",
  },
  {
    index: 3,
    prompt: "Walk through your Component 2 Canvas topology bottlenecks and hot-key mitigation.",
    candidateExcerpt:
      "A single tenant key can saturate one Redis shard. I added consistent hashing with salted sub-keys and an L1 in-memory leaky bucket at the API Gateway.",
    score: 87,
    wpm: 139,
    fillers: 0,
    hesitationSpike: "None detected",
    skepticProbe: "How do salted sub-keys affect strict global burst accuracy?",
    coachRewrite:
      "Quantify the exact trade-off: N=8 salted buckets caps hot-key contention by 8x while introducing at most ±12% burst jitter.",
  },
];

export const PASSPORT_PRESETS: PassportProfilePreset[] = [
  {
    id: "backend",
    label: "Senior Backend · L5",
    tier: "Level 4 · Offer Ready",
    calibratedSessions: 6,
    percentile: "Top 11% Cohort",
    scores: [88, 91, 86, 89, 84, 90, 85, 87],
    benchmark: [76, 78, 75, 74, 77, 75, 78, 76],
  },
  {
    id: "staff",
    label: "Staff Systems · L6",
    tier: "Level 5 · Principal Track",
    calibratedSessions: 11,
    percentile: "Top 6% Cohort",
    scores: [93, 92, 90, 95, 88, 91, 89, 94],
    benchmark: [84, 83, 82, 85, 80, 82, 83, 84],
  },
  {
    id: "ml",
    label: "ML Infrastructure · L5",
    tier: "Level 4 · Calibrated",
    calibratedSessions: 5,
    percentile: "Top 14% Cohort",
    scores: [90, 85, 88, 84, 82, 87, 89, 92],
    benchmark: [78, 76, 77, 74, 75, 76, 79, 80],
  },
];

export interface SessionBlueprint {
  trackId: InterviewTrackId;
  trackLabel: string;
  currentPrompt: string;
  followups: string[];
  sampleAnswer: string;
  initialTranscript: Array<{
    id: string;
    speaker: "candidate" | "ai";
    text: string;
    isFinal: boolean;
  }>;
}

const BLUEPRINTS_BY_TRACK: Record<InterviewTrackId, SessionBlueprint> = {
  system_design: {
    trackId: "system_design",
    trackLabel: "System Design",
    currentPrompt: "How do you handle split-brain behavior during a network partition?",
    followups: [
      "Your fail-open lease helps availability, but how do you prevent a bursty tenant from exhausting local node memory during a 30-second partition?",
      "If you shard Redis by tenant_id, what happens when a single celebrity tenant generates 60% of global traffic?",
      "Walk me through your p99 latency budget from edge POP ingress to Redis Lua execution.",
    ],
    sampleAnswer:
      "We can cap per-node memory leases with a bounded ring buffer and trigger adaptive backpressure.",
    initialTranscript: [
      {
        id: "1",
        speaker: "ai",
        text: "System initialized. Walk me through how you would design a distributed rate limiter across edge regions.",
        isFinal: true,
      },
      {
        id: "2",
        speaker: "candidate",
        text: "I would use a token bucket algorithm backed by Redis with atomic Lua scripts...",
        isFinal: true,
      },
      {
        id: "3",
        speaker: "ai",
        text: "Acknowledged. How do you handle split-brain behavior during a network partition?",
        isFinal: true,
      },
    ],
  },
  technical: {
    trackId: "technical",
    trackLabel: "Technical & DSA",
    currentPrompt:
      "How would you bound memory and false-positive drift in a streaming Top-K heavy-hitters pipeline?",
    followups: [
      "Walk through the time and space complexity trade-off between a Count-Min Sketch + min-heap vs. Space-Saving.",
      "Under lock-free concurrent updates across 16 worker threads, where does cache-line contention appear?",
      "What happens to your invariant when the key distribution suddenly shifts mid-window?",
    ],
    sampleAnswer:
      "We pair a fixed-width Count-Min Sketch with a bounded Space-Saving min-heap, giving O(1) per-event updates and deterministic memory.",
    initialTranscript: [
      {
        id: "1",
        speaker: "ai",
        text: "Round initialized. Let's design an in-memory streaming Top-K frequency tracker at 250k events/sec.",
        isFinal: true,
      },
      {
        id: "2",
        speaker: "candidate",
        text: "Exact hash maps blow up on high-cardinality streams, so I'd combine approximate sketching with a min-heap.",
        isFinal: true,
      },
      {
        id: "3",
        speaker: "ai",
        text: "Good start. How would you bound memory and false-positive drift in a streaming Top-K heavy-hitters pipeline?",
        isFinal: true,
      },
    ],
  },
  behavioral: {
    trackId: "behavioral",
    trackLabel: "Behavioral / STAR",
    currentPrompt:
      "Tell me about a high-severity production incident where you disagreed with another team's root-cause assessment.",
    followups: [
      "What specific metric or artifact convinced the other lead to adopt your mitigation plan?",
      "In hindsight, what guardrail or process change did you institute so the failure mode couldn't recur?",
      "How did you balance immediate customer recovery against preserving diagnostic telemetry?",
    ],
    sampleAnswer:
      "During a checkout latency spike, I pulled p99 connection-pool traces to show lock contention in the auth proxy, aligned both teams on a 15-minute rollback, and cut MTTR by 64%.",
    initialTranscript: [
      {
        id: "1",
        speaker: "ai",
        text: "Behavioral round ready. Let's focus on ownership, disagreement, and incident leadership using crisp STAR framing.",
        isFinal: true,
      },
      {
        id: "2",
        speaker: "ai",
        text: "Tell me about a high-severity production incident where you disagreed with another team's root-cause assessment.",
        isFinal: true,
      },
    ],
  },
  hr: {
    trackId: "hr",
    trackLabel: "HR & Alignment",
    currentPrompt:
      "Walk me through why you're targeting a step up in architectural scope right now and what environment brings out your best work.",
    followups: [
      "How do you evaluate trade-offs between shipping fast on a small team versus investing in platform reliability?",
      "Tell me about feedback from a manager that changed how you collaborate across functions.",
      "What does success in your first 90 days in this role look like to you?",
    ],
    sampleAnswer:
      "Over the last two years I owned end-to-end reliability across three core services, and I want to multiply that impact across platform-wide latency and developer velocity.",
    initialTranscript: [
      {
        id: "1",
        speaker: "ai",
        text: "Alignment round started. Let's explore your career trajectory, scope motivation, and team culture fit.",
        isFinal: true,
      },
      {
        id: "2",
        speaker: "ai",
        text: "Walk me through why you're targeting a step up in architectural scope right now and what environment brings out your best work.",
        isFinal: true,
      },
    ],
  },
};

export function getSessionBlueprint(sessionId: string): SessionBlueprint {
  const matchedSample = SAMPLE_SESSIONS.find((s) => s.id === sessionId);
  if (matchedSample) {
    return BLUEPRINTS_BY_TRACK[matchedSample.trackId];
  }
  const normalized = sessionId.toLowerCase();
  if (normalized.includes("behav")) return BLUEPRINTS_BY_TRACK.behavioral;
  if (normalized.includes("tech") || normalized.includes("dsa")) {
    return BLUEPRINTS_BY_TRACK.technical;
  }
  if (normalized.includes("hr")) return BLUEPRINTS_BY_TRACK.hr;
  return BLUEPRINTS_BY_TRACK.system_design;
}
