export const originalQuestions = [
  // --- PHYSICS (Questions 1 - 7) ---
  {
    id: 1,
    subject: 'Physics',
    topic: 'Laws of Motion & Friction',
    question: 'A block of mass 2 kg rests on a rough horizontal plane with coefficient of static friction μ_s = 0.5. A horizontal force of 6 N is applied on the block (take g = 10 m/s²). The frictional force exerted by the plane on the block is:',
    options: ['10 N', '6 N', '4 N', '0 N'],
    correctIndex: 1,
    explanation: 'Limiting friction f_max = μ_s·N = 0.5 × (2 × 10) = 10 N. Because applied force (6 N) < 10 N, the block does not slip. Static friction is self-adjusting to match the applied force: f_s = 6 N.'
  },
  {
    id: 2,
    subject: 'Physics',
    topic: 'Work, Energy & Power',
    question: 'A variable force F = (3x² + 4) N acts on a body of mass 1 kg, displacing it from x = 0 to x = 2 m. The total work done by the force is:',
    options: ['12 J', '16 J', '24 J', '8 J'],
    correctIndex: 1,
    explanation: 'Work done by a variable force is the integral W = ∫₀² (3x² + 4) dx = [x³ + 4x]₀² = (8 + 8) - 0 = 16 Joules.'
  },
  {
    id: 3,
    subject: 'Physics',
    topic: 'Rotational Motion',
    question: 'A solid cylinder and a thin-walled hollow cylinder of the same mass and outer radius roll down an inclined plane without slipping from the same height. Which reaches the bottom first?',
    options: ['Solid cylinder', 'Hollow cylinder', 'Both reach simultaneously', 'Depends on angle of inclination'],
    correctIndex: 0,
    explanation: 'Acceleration down an incline is a = g·sin(θ) / (1 + I/mR²). The solid cylinder has a smaller radius of gyration (I = 0.5 mR² vs I = mR² for hollow), producing higher acceleration and shorter transit time.'
  },
  {
    id: 4,
    subject: 'Physics',
    topic: 'Gravitation',
    question: 'If the radius of the Earth contracts by 1% while its mass remains constant, the acceleration due to gravity on its surface will:',
    options: ['Increase by approximately 2%', 'Decrease by approximately 2%', 'Increase by 1%', 'Remain unchanged'],
    correctIndex: 0,
    explanation: 'Since g = GM/R², taking differentials gives dg/g = -2(dR/R). A 1% decrease in radius results in approximately a +2% increase in surface gravity.'
  },
  {
    id: 5,
    subject: 'Physics',
    topic: 'Mechanical Properties of Fluids',
    question: 'An ideal fluid flows steadily along a streamline through a horizontal pipe of varying cross-section. At a point where the velocity of flow is maximum, the static pressure of water is:',
    options: ['Minimum', 'Maximum', 'Zero', 'Independent of velocity'],
    correctIndex: 0,
    explanation: 'By Bernoulli\'s Principle for horizontal streamline flow: P + 0.5ρv² = constant. Where flow speed v is highest, static pressure P drops to its minimum.'
  },
  {
    id: 6,
    subject: 'Physics',
    topic: 'Thermodynamics',
    question: 'In an adiabatic expansion of an ideal gas, the work done by the gas is at the expense of its:',
    options: ['Internal energy', 'Heat absorbed from surroundings', 'Potential energy', 'Enthalpy of combustion'],
    correctIndex: 0,
    explanation: 'By the First Law of Thermodynamics: ΔQ = ΔU + W. For an adiabatic process, ΔQ = 0, so W = -ΔU. Work performed during expansion directly reduces the gas\'s internal energy and temperature.'
  },
  {
    id: 7,
    subject: 'Physics',
    topic: 'Oscillations',
    question: 'A simple pendulum is suspended from the roof of an elevator accelerating upwards with acceleration a = g/2. Its new time period relative to stationary period T₀ is:',
    options: ['T₀ · √(2/3)', 'T₀ · √(3/2)', '2 · T₀', 'T₀ / 2'],
    correctIndex: 0,
    explanation: 'Effective gravity inside the upward accelerating frame is g_eff = g + a = 1.5g. Since T = 2π√(L/g_eff), the ratio is T/T₀ = √(g / 1.5g) = √(2/3).'
  },

  // --- CHEMISTRY (Questions 8 - 14) ---
  {
    id: 8,
    subject: 'Chemistry',
    topic: 'Atomic Structure',
    question: 'The total number of nodes (radial + angular) in a 4d orbital is equal to:',
    options: ['3', '2', '4', '1'],
    correctIndex: 0,
    explanation: 'Total nodes = n - 1. For a 4d subshell, n = 4. Total nodes = 4 - 1 = 3 (comprising n - l - 1 = 4 - 2 - 1 = 1 radial node and l = 2 angular nodes).'
  },
  {
    id: 9,
    subject: 'Chemistry',
    topic: 'Chemical Bonding & Molecular Structure',
    question: 'Which of the following molecules has a square planar geometry according to VSEPR theory?',
    options: ['XeF₄', 'SF₄', 'SiF₄', 'BF₄⁻'],
    correctIndex: 0,
    explanation: 'XeF₄ contains 8 valence electrons from Xenon + 4 from Fluorine = 12 electrons (6 pairs: 4 bonding pairs and 2 lone pairs). The octahedral electronic arrangement positions the two lone pairs opposite each other, creating a square planar molecular shape.'
  },
  {
    id: 10,
    subject: 'Chemistry',
    topic: 'Thermodynamics',
    question: 'For a spontaneous reaction at all temperatures, the thermodynamic criteria are:',
    options: ['ΔH < 0 and ΔS > 0', 'ΔH > 0 and ΔS < 0', 'ΔH > 0 and ΔS > 0', 'ΔH < 0 and ΔS < 0'],
    correctIndex: 0,
    explanation: 'From the Gibbs free energy relation ΔG = ΔH - TΔS, when enthalpy is exothermic (ΔH < 0) and entropy increases (ΔS > 0), ΔG remains strictly negative regardless of temperature T.'
  },
  {
    id: 11,
    subject: 'Chemistry',
    topic: 'Equilibrium',
    question: 'For the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what will be the effect of compressing the mixture at constant temperature to increase the pressure on the equilibrium state?',
    options: ['Shifts in the forward direction', 'Shifts in the reverse direction', 'Equilibrium constant increases', 'No change in composition'],
    correctIndex: 0,
    explanation: 'By Le Chatelier\'s Principle, increasing external pressure causes the system to shift toward the side with fewer moles of gas (from 4 moles of reactants to 2 moles of products).'
  },
  {
    id: 12,
    subject: 'Chemistry',
    topic: 'Organic Chemistry: Hydrocarbons',
    question: 'Addition of HBr to propene in the presence of benzoyl peroxide yields 1-bromopropane because of:',
    options: ['Anti-Markovnikov free radical mechanism', 'Carbocation intermediate formation', 'Electrophilic addition via cyclic bromonium', 'Nucleophilic substitution'],
    correctIndex: 0,
    explanation: 'Peroxide homolysis produces radicals that abstract hydrogen from HBr. The resulting bromine radical adds to the terminal carbon of propene, forming a secondary radical. This radical abstracts H from HBr to yield 1-bromopropane.'
  },
  {
    id: 13,
    subject: 'Chemistry',
    topic: 'Redox Reactions',
    question: 'In the reaction 2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → K₂SO₄ + 2MnSO₄ + 10CO₂ + 8H₂O, the equivalent weight of KMnO₄ (Molar mass M) is:',
    options: ['M / 5', 'M / 3', 'M / 2', 'M / 1'],
    correctIndex: 0,
    explanation: 'In acidic media, Mn changes oxidation state from +7 in MnO₄⁻ to +2 in Mn²⁺, representing a net gain of 5 electrons. Thus, equivalent weight = Molar mass / n-factor = M / 5.'
  },
  {
    id: 14,
    subject: 'Chemistry',
    topic: 'Classification of Elements',
    question: 'Which of the following sets of elements exhibits the correct order of increasing first ionization enthalpy?',
    options: ['B < C < O < N', 'B < C < N < O', 'O < N < C < B', 'C < B < N < O'],
    correctIndex: 0,
    explanation: 'Ionization enthalpy increases across a period, but Nitrogen (2p³) possesses a half-filled, extra-stable electronic configuration, giving it a higher first ionization enthalpy than Oxygen (2p⁴).'
  },

  // --- MATHEMATICS (Questions 15 - 20) ---
  {
    id: 15,
    subject: 'Mathematics',
    topic: 'Complex Numbers',
    question: 'If z = x + iy such that |z - 1| = |z + 1|, then the locus of z in the Argand plane is:',
    options: ['The imaginary axis (x = 0)', 'The real axis (y = 0)', 'A circle with radius 1', 'A line inclined at 45 degrees'],
    correctIndex: 0,
    explanation: '|z - 1|² = |z + 1|² expands to (x - 1)² + y² = (x + 1)² + y². Simplifying: -2x = 2x → 4x = 0 → x = 0, which is the imaginary y-axis.'
  },
  {
    id: 16,
    subject: 'Mathematics',
    topic: 'Sequences & Series',
    question: 'The sum of the infinite geometric series 1 + 1/3 + 1/9 + 1/27 + ... is equal to:',
    options: ['3 / 2', '4 / 3', '2', '5 / 3'],
    correctIndex: 0,
    explanation: 'For an infinite geometric progression with first term a = 1 and common ratio r = 1/3: S_inf = a / (1 - r) = 1 / (1 - 1/3) = 1 / (2/3) = 3/2.'
  },
  {
    id: 17,
    subject: 'Mathematics',
    topic: 'Straight Lines',
    question: 'The perpendicular distance between the parallel lines 3x + 4y - 9 = 0 and 6x + 8y + 15 = 0 is:',
    options: ['3.3 units', '2.4 units', '1.8 units', '0.6 units'],
    correctIndex: 0,
    explanation: 'Multiply the first line by 2 to equate coefficients: 6x + 8y - 18 = 0. Distance formula d = |c₁ - c₂| / √(a² + b²) = |15 - (-18)| / √(36 + 64) = 33 / 10 = 3.3 units.'
  },
  {
    id: 18,
    subject: 'Mathematics',
    topic: 'Conic Sections',
    question: 'The eccentricity of the hyperbola 9x² - 16y² = 144 is equal to:',
    options: ['5 / 4', '4 / 3', '5 / 3', '7 / 4'],
    correctIndex: 0,
    explanation: 'Dividing by 144 yields x²/16 - y²/9 = 1, where a² = 16 and b² = 9. Eccentricity e = √(1 + b²/a²) = √(1 + 9/16) = √(25/16) = 5/4.'
  },
  {
    id: 19,
    subject: 'Mathematics',
    topic: 'Limits & Derivatives',
    question: 'The value of lim(x → 0) [(1 - cos(2x)) / x²] is:',
    options: ['2', '1', '0', '4'],
    correctIndex: 0,
    explanation: 'Using the trigonometric identity 1 - cos(2x) = 2 sin²(x), the limit becomes 2 · [lim(x→0) (sin x / x)]² = 2 · (1)² = 2.'
  },
  {
    id: 20,
    subject: 'Mathematics',
    topic: 'Binomial Theorem',
    question: 'The total number of terms in the algebraic expansion of (x + a)¹⁰⁰ + (x - a)¹⁰⁰ after collecting like terms is:',
    options: ['51', '101', '50', '200'],
    correctIndex: 0,
    explanation: 'Expanding both binomials cancels out all odd-power terms. The remaining terms correspond to even powers: r = 0, 2, 4, ..., 100, yielding exactly (100 / 2) + 1 = 51 non-zero terms.'
  }
];
