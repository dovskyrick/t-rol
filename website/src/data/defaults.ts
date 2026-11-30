// Built-in content: shown until the back-office saves its own (and whenever Firebase is unreachable).
// Roadmap text mirrors docs/ROADMAP.md (34 words per section); keep the two in sync.
import type { SiteData } from '../lib/types';

export const defaults: SiteData = {
  home: {
    headline: 'Robot learning, put to work.',
    intro:
      'T-RoL designs learning-based manipulation systems on affordable hardware: from teleoperated data collection to trained policies running on real robot arms, scoped to the task your business actually has.',
    capabilities: ['Imitation learning', 'Teleoperation', 'Policy training', 'Evaluation', 'Hardware integration', 'Workshops'],
    approach: [
      'Scope | A short conversation to define the task, the environment and what success looks like.',
      'Assess | A candid feasibility study: what learning can solve, what it cannot, and at what cost.',
      'Pilot | A focused build on real hardware, with success criteria agreed in advance.',
      'Hand over | Documented code, data and training workflows your team can run and extend.',
    ],
  },
  solutions: [
    {
      id: 'teleop',
      title: 'Teleoperation & data collection',
      summary: 'Leader–follower teleoperation rigs and recording pipelines that turn expert demonstrations into clean, versioned training datasets.',
      points: ['Leader–follower arm setups', 'Multi-camera recording and synchronisation', 'Dataset curation, versioning and review'],
    },
    {
      id: 'policy',
      title: 'Policy training & evaluation',
      summary: 'Training and benchmarking of modern imitation learning policies on open-source frameworks, evaluated on real hardware.',
      points: ['Action-chunking transformers and diffusion policies', 'Vision-language-action model fine-tuning', 'Success-rate evaluation protocols'],
    },
    {
      id: 'hardware',
      title: 'Hardware integration',
      summary: 'Low-cost robot arms, grippers and cameras assembled, calibrated and integrated into a working cell.',
      points: ['Arm assembly and calibration', 'Camera mounting and calibration', 'Scripted and learned motion, combined'],
    },
    {
      id: 'workshops',
      title: 'Workshops',
      summary: 'Hands-on sessions that help teams adopt robot learning with their own hardware and data.',
      points: ['Introductory and advanced formats', 'Built around your use case', 'Materials your team keeps'],
    },
  ],
  projects: [
    {
      id: 'luigi',
      name: 'Luigi Cole Kölnmanne',
      tagline: 'Flagship demonstrator: a robot arm that plays chess on a real board.',
      status: 'In development',
      body:
        'Luigi Cole Kölnmanne is a desktop robot arm that plays chess on a physical board against human opponents. A camera reads the board, a chess engine chooses the reply, and the arm moves the piece.\n\n' +
        'The project brings perception, planning and manipulation together in one system that has to work in front of an audience, game after game. It is built for exhibition use and will serve as our test bed for learned grasping policies.',
      published: true,
    },
  ],
  roadmap: [
  {
    id: "r0",
    heading: "Mission",
    status: "",
    text: "T-RoL, Technologies of Robot Learning, helps businesses turn robot learning research into working machines. We combine affordable open hardware, open-source learning frameworks and careful engineering to deliver practical, demonstrable automation that earns its place."
  },
  {
    id: "r1",
    heading: "Principles",
    status: "",
    text: "Demonstrate before we promise. Prefer open, auditable tools. Keep systems small enough to understand and repair. Grow at the pace our clients and results justify; every commitment we make is one we can keep."
  },
  {
    id: "r2",
    heading: "Phase 0: Foundations",
    status: "in progress",
    text: "Establish the engineering base: a reproducible training environment, low-cost robot arms, data collection through teleoperation, and documented workflows for imitation learning. Everything we build later rests on this repeatable, well-documented foundation."
  },
  {
    id: "r3",
    heading: "Phase 1: Flagship demonstrator",
    status: "in progress",
    text: "Luigi Cole Kölnmanne, a desktop robot arm that plays physical chess against people. It combines camera perception, a chess engine and precise manipulation, with learned grasping policies as the next step."
  },
  {
    id: "r4",
    heading: "Phase 2: Public presence",
    status: "in progress",
    text: "Launch t-rol.com with a clear description of our capabilities, a documented flagship project and a simple way to get in touch. The site grows alongside our work, never ahead of it."
  },
  {
    id: "r5",
    heading: "Phase 3: Company formation",
    status: "planned",
    text: "Register the company in Portugal with a lean structure and low fixed costs. Formal registration follows real demand, so resources go into engineering and client results rather than overhead, offices or administration."
  },
  {
    id: "r6",
    heading: "Phase 4: Pilot engagements",
    status: "planned",
    text: "Run a few paid pilot projects with businesses, labs and makers who need a specific manipulation task automated. Each pilot has a defined scope, measurable success criteria and an honest feasibility assessment."
  },
  {
    id: "r7",
    heading: "Phase 5: Solutions portfolio",
    status: "planned",
    text: "Package proven, field-tested work into repeatable offerings: teleoperation and data collection setups, policy training and evaluation, hardware integration for low-cost arms, and hands-on workshops that help client teams adopt robot learning themselves."
  },
  {
    id: "r8",
    heading: "Phase 6: Sustainable growth",
    status: "long term",
    text: "Expand deliberately, funded by client work. We favour depth over speed, long relationships over volume, and a team that grows only when the work requires it. Profitability matters more than headlines."
  },
  {
    id: "r9",
    heading: "Partners and investment",
    status: "",
    text: "We warmly welcome conversations with clients, research groups, hardware makers and aligned investors. Strategic capital would accelerate this roadmap, but the plan does not depend on it. Our direction stays set by engineering results."
  }
],
  about: {
    body:
      'T-RoL (Technologies of Robot Learning) builds practical robot learning solutions for businesses, labs and makers.\n\n' +
      'Advances in imitation learning mean robots can now learn manipulation skills from demonstrations, on hardware that costs a fraction of a traditional industrial cell. Our work is to make that useful: choosing the right tasks, collecting good data, training and evaluating policies, and integrating them into systems that run reliably.\n\n' +
      'We work with open-source frameworks and open hardware wherever possible, so what we build stays transparent and maintainable.',
    founderName: '',
    founderRole: 'Founder & CEO',
    location: '',
    email: '',
    linkedin: '',
    legalNote: 'T-RoL currently operates as a brand ahead of company registration. Engagements are agreed individually and in writing.',
  },
};
