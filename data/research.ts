export interface ResearchTopic {
  id: string;
  title: string;
  tag: string;
  description: string;
  groundedPhysics: string;
  exploratoryHypothesis: string;
  keyQuestions: string[];
}

export const researchPillars: ResearchTopic[] = [
  {
    id: 'dimensions',
    title: 'Higher Dimensions & Geometric Projections',
    tag: 'DIMENSIONS',
    description:
      'Investigating geometric analogies, compactification frameworks, and experimental constraints on n-dimensional spacetime.',
    groundedPhysics:
      'Rooted in differential geometry, Kaluza-Klein compactification, string-theory internal manifolds, ADD large extra dimensions, Randall-Sundrum warped spacetime, and 2026 PDG / CMS 13.6 TeV bounds.',
    exploratoryHypothesis:
      'Independent conceptual frameworks distinguishing higher-dimensional spatial coordinates from emergent Everettian quantum branching and atomic-configuration decoherence.',
    keyQuestions: [
      'How do rotation dynamics in 4D space (such as Clifford rotations) map to observable 3D vectors?',
      'How do model-dependent ADD bounds (CMS-PAS-NPS-25-008 at 13.6 TeV) constrain extra-dimensional scales?',
      'What exact mathematical conditions separate extra spatial coordinates from decoherence-driven quantum branches?'
    ]
  },
  {
    id: 'time',
    title: 'The Arrow of Time & Chronological Topology',
    tag: 'TIME',
    description:
      'Analyzing the asymmetry of time, thermodynamic entropy, and the structural nature of chronological causality.',
    groundedPhysics:
      "Established in the Second Law of Thermodynamics, special relativity's light cones, and the Einstein-Minkowski block universe concept.",
    exploratoryHypothesis:
      'Exploring conceptual thought experiments regarding whether temporal flow is an intrinsic dimension or an emergent byproduct of quantum information entanglement.',
    keyQuestions: [
      'Is the thermodynamic arrow of time an absolute invariant or an observer-dependent entropy gradient?',
      'How does causal determinism hold at extreme cosmological horizon transitions?',
      'Could time coordinates possess subtle cyclical or multi-path structures in high-gravity systems?'
    ]
  },
  {
    id: 'space',
    title: 'Spacetime Fabric & Vacuum Topology',
    tag: 'SPACE',
    description:
      'Conceptual inquiries into the fundamental continuity, curvature, and energy density of the spacetime continuum.',
    groundedPhysics:
      'Grounded in Einstein field equations, general relativity curvature tensors, and quantum field vacuum fluctuations.',
    exploratoryHypothesis:
      'Theoretical notes on whether spatial fabric can be modeled as a discrete information network rather than a continuous smooth background manifold.',
    keyQuestions: [
      'Does spacetime remain smooth at Planck scales or dissolve into discrete topological networks?',
      'How does vacuum energy contribute to spatial expansion on cosmological scales?',
      'What geometric constraints govern topological transitions in curved spacetime?'
    ]
  }
];

export const researchNotes = [
  {
    id: 'note-01',
    date: 'Manuscript · Nov 2026',
    title: 'Beyond Three Spatial Dimensions: Critical Review',
    status: 'Completed Manuscript',
    excerpt:
      '10-page synthesis of Kaluza-Klein, String/M-theory compactification, ADD & Randall-Sundrum frameworks, 2026 PDG/CMS 13.6 TeV collider constraints, and an exploratory atomic-configuration decoherence branching question.'
  },
  {
    id: 'note-02',
    date: 'Exploration Note 02',
    title: 'Entropy Gradients and the Subjective Progression of Time',
    status: 'Inquiry in Progress',
    excerpt:
      'Comparing the cosmological low-entropy boundary condition of the Big Bang with local thermodynamic arrows in closed versus open physical systems.'
  },
  {
    id: 'note-03',
    date: 'Exploration Note 03',
    title: 'Information Horizon Dynamics in Discrete Geometry',
    status: 'Independent Hypothesis',
    excerpt:
      'Investigating if space volume can be represented as maximum holographic information packing bounded by surface horizon boundary conditions.'
  }
];
