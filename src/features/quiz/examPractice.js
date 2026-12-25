// Each factory returns [prompt, numeric answer, worked solution]. Original practice only.
const kinematics = [
  (n, exam) => exam === 'NEET'
    ? [`A sprinter covers ${12 * n} m in 6 s at constant speed. Find the speed (m/s).`, 2 * n, 'Speed is distance divided by time.']
    : [`A trolley accelerates at ${n} m/s² for 3 s. Find the increase in speed (m/s).`, 3 * n, 'The change in speed is at = 3a.'],
  (n, exam) => exam === 'JEE'
    ? [`A particle starts at ${n} m with velocity −4 m/s and acceleration 2 m/s². Find its position after 5 s (m).`, n + 5, 'Use x = x₀ + ut + at²/2 = x₀ − 20 + 25.']
    : [`A cyclist moving at ${2 * n} m/s slows uniformly to rest in 8 s. How far does the cyclist travel while braking (m)?`, 8 * n, 'Average speed is half the initial speed. Multiply by 8 s.'],
  (n, exam) => exam === 'NEET'
    ? [`A runner starts at rest, accelerates at ${n} m/s² for 4 s and then brakes uniformly to rest in 2 s. What is the total distance (m)?`, 12 * n, 'The peak speed is 4a. The velocity–time graph is a triangle with base 6 s, so the area is 12a.']
    : [`An object moves at ${n} m/s for 3 s, then accelerates at 2 m/s² for 4 s before coming to rest uniformly in 2 s. Find its total distance (m).`, 8 * n + 24, 'Add distances: 3u, 4u + 16, and u + 8 during braking.'],
];

const moles = [
  (n, exam) => exam === 'NEET'
    ? [`How many moles of O atoms are present in ${n} mol of CO₂?`, 2 * n, 'Each carbon dioxide molecule contains two oxygen atoms.']
    : [`What mass of CO₂ (g) corresponds to ${n / 2} mol? Use a molar mass of 44 g/mol.`, n * 22, 'Multiply the amount in moles by 44 g/mol.'],
  (n, exam) => exam === 'JEE'
    ? [`A solution contains ${n / 10} mol of KNO₃ in 250 mL. It is diluted with water to 500 mL. Find its final concentration in mmol/L.`, 200 * n, 'The solute amount is unchanged. Divide its amount in mmol by 0.500 L.']
    : [`A sample of ${4 * n} g of H₂ reacts with excess oxygen. Find the mass of water produced (g). Use H₂ = 2 and H₂O = 18 g/mol.`, 36 * n, 'There are 2n mol of H₂ for mass 4n g. The reaction gives the same amount of water in moles.'],
  (n, exam) => exam === 'NEET'
    ? [`A mixture contains ${5 * n} g pure CaCO₃ and ${5 * n} g inert solid. It reacts with excess acid. At 24 L/mol, find the volume of CO₂ produced (L). Use CaCO₃ = 100 g/mol.`, 1.2 * n, 'Each mole of CaCO₃ releases one mole of CO₂. Multiply 5n/100 mol by 24 L/mol.']
    : [`A ${10 * n} g mixture contains 60% CaCO₃ by mass. Excess acid gives CO₂, but only 75% of the theoretical gas is collected. Find the collected mass (g). Use CaCO₃ = 100 and CO₂ = 44 g/mol.`, 1.98 * n, 'The theoretical CO₂ mass is (0.60 × sample mass/100) × 44. Multiply by 0.75 for collection.'],
];

const sets = [
  (n, exam) => exam === 'JEE'
    ? [`Two disjoint finite sets have ${n} and ${n + 3} elements. How many elements are in their Cartesian product?`, n * (n + 3), 'There is one ordered pair for each choice of an element from each set.']
    : [`A set A has ${2 * n + 4} elements. Its subset B has ${n} elements. How many elements belong to A − B?`, n + 4, 'Subtract the cardinality of B from that of A.'],
  (n, exam) => exam === 'JEE'
    ? [`A × B has ${12 * n} ordered pairs and B × B has 36. How many elements are in A ∪ B if A and B are disjoint?`, 2 * n + 6, 'B has 6 elements, so A has 12n/6 = 2n. Disjoint sets have additive cardinalities.']
    : [`Two sets contain ${n + 12} and ${n + 7} elements, and their intersection contains 5. Find the number of elements in their union.`, 2 * n + 14, 'Add both cardinalities and subtract the intersection once.'],
  (n, exam) => exam === 'JEE'
    ? [`Three sets have ${3 * n}, ${4 * n} and ${5 * n} elements. Their pairwise intersections have ${n}, ${2 * n} and ${2 * n} elements, and their triple intersection has ${n}. How many elements belong to exactly one set?`, 5 * n, 'Start with the sum of the three cardinalities. Subtract twice the sum of the pairwise intersections, then add three times the triple intersection.']
    : [`In a group of ${5 * n + 40}, ${3 * n + 12} chose physics and ${2 * n + 9} chose chemistry. Exactly ${n + 3} chose both. How many chose neither?`, n + 22, 'Compute the union by adding the two groups and subtracting the overlap, then subtract the union from the total.'],
];

const cellCycle = [
  (n, exam) => exam === 'NEET'
    ? [`A ${4 * n}-chromosome cell is in mitotic prophase after S phase. How many sister chromatids are present in total?`, 8 * n, 'Each of the 4n chromosomes has two sister chromatids after replication.']
    : [`A diploid cell has ${4 * n} chromosomes. How many chromosomes will each genetically normal daughter cell have after mitosis?`, 4 * n, 'Mitosis maintains the parental chromosome number in each daughter.'],
  (n, exam) => exam === 'NEET'
    ? [`In metaphase I, a diploid meiocyte has ${4 * n} chromosomes. How many bivalents does it form?`, 2 * n, 'Each bivalent consists of two homologous chromosomes.']
    : [`A diploid cell with 2n = ${4 * n} completes meiosis I. How many chromatids are present in each daughter nucleus?`, 4 * n, 'Each daughter receives half the original chromosome number, but each chromosome still has two chromatids.'],
  (n, exam) => exam === 'NEET'
    ? [`A diploid meiocyte has ${4 * n} chromosomes. At metaphase II, how many chromatids are present altogether across both cells from meiosis I?`, 8 * n, 'Each cell has half the original chromosome count, with two chromatids per chromosome. Summing over both cells gives twice the original chromosome count.']
    : [`A cell in G1 contains ${4 * n} pg of DNA. It completes one mitosis. Each daughter then enters S phase and completes DNA replication. How much DNA is in one daughter at the end of its S phase (pg)?`, 8 * n, 'Mitosis gives each daughter the same DNA amount as the original G1 cell. The daughter’s S phase doubles it.'],
];

const circuits = [
  (n, exam) => exam === 'NEET'
    ? [`A ${2 * n} A current flows for 3 s. How much charge crosses a cross-section (C)?`, 6 * n, 'Charge transferred is the product of current and time, Q = It.']
    : [`A ${2 * n} Ω resistor carries 3 A. What is the voltage across it (V)?`, 6 * n, 'Use Ohm’s law: V = IR.'],
  (n, exam) => exam === 'JEE'
    ? [`A ${3 * n} Ω resistor and a ${6 * n} Ω resistor are in parallel. This combination is in series with a ${2 * n} Ω resistor. Find the total resistance (Ω).`, 4 * n, 'The parallel equivalent is 2n Ω. Add another 2n Ω for the series resistor.']
    : [`A ${4 * n} Ω resistor carries 2 A steadily for 5 s. Find the heat produced (J).`, 80 * n, 'Joule heating is I²Rt.'],
  (n, exam) => exam === 'NEET'
    ? [`A battery with emf ${6 * n} V and internal resistance ${n} Ω supplies a ${2 * n} Ω load. Find the power delivered to the load (W).`, 8 * n, 'The total resistance is 3n Ω, so the current is 2 A. Load power is I² times the load resistance.']
    : [`An ideal ${12 * n} V source supplies a ${3 * n} Ω resistor in series with two parallel ${6 * n} Ω resistors. Find the power dissipated by one of the parallel resistors (W).`, 6 * n, 'The total resistance is 6n Ω. Total current is 2 A and divides equally between the parallel branches.'],
];

const solutions = [
  (n, exam) => exam === 'NEET'
    ? [`A solution contains ${n / 10} mol solute and 0.50 kg solvent. Find its molality (mol/kg).`, n / 5, 'Molality is moles of solute per kilogram of solvent.']
    : [`Find the molarity when ${n / 10} mol of glucose makes 0.50 L of solution. Give the result in mol/L.`, n / 5, 'Molarity is amount of solute divided by the volume of the solution in litres.'],
  (n, exam) => exam === 'NEET'
    ? [`A student dissolves ${18 * n} g glucose in 500 g of water. Use 180 g/mol for glucose. Find its molality (mol/kg).`, n / 5, 'The amount of glucose is n/10 mol and the solvent weighs 0.500 kg.']
    : [`A ${50 * n} mL portion of 2.0 M solution is diluted to a final volume of ${200 * n + 50} mL. Find the new molarity (mol/L), rounded to three decimal places.`, 100 * n / (200 * n + 50), 'Use M₁V₁ = M₂V₂, since dilution leaves the amount of solute unchanged.'],
  (n, exam) => exam === 'JEE'
    ? [`A mixture contains ${n / 10} mol glucose and ${n / 5} mol fully dissociated NaCl in 0.50 kg water. Find the ideal freezing-point depression (K). Use Kf = 1.86 K·kg/mol.`, 1.86 * n, 'Count solute particles: n/10 + 2(n/5) = n/2 mol. Divide by 0.50 kg and multiply by Kf.']
    : [`A ${n / 10} mol/kg solution of an electrolyte A₂B dissociates 50% into 2A⁺ and B²⁻. Find the freezing-point depression (K) in water, using Kf = 1.86 K·kg/mol.`, 0.372 * n, 'The van ’t Hoff factor is 1 + 0.50(3 − 1) = 2. Then ΔTf = iKf m.'],
];

const matrices = [
  n => [`For A = [[${n}, 1], [${n + 2}, 3]], what is entry (1, 2) of Aᵀ?`, n + 2, 'The entry at row 1, column 2 of the transpose equals row 2, column 1 of A.'],
  (n, exam) => exam === 'JEE'
    ? [`For A = [[${n}, 1], [0, 2]], what is the (1, 2) entry of A²?`, n + 2, 'Multiply the first row of A by the second column of A: n × 1 + 1 × 2.']
    : [`Find the determinant of [[${n}, 3], [2, 5]].`, 5 * n - 6, 'The 2 × 2 determinant is the main diagonal product minus the other diagonal product.'],
  (n, exam) => exam === 'JEE'
    ? [`If A = [[${n}, 1], [0, 2]], find the (1, 2) entry of A³.`, n * n + 2 * n + 4, 'A² has first row [n², n + 2]. Dot it with [1, 2] to obtain n² + 2n + 4.']
    : [`The inverse of [[${n}, 2], [1, 3]] has a (1, 2) entry of what value? Round to three decimal places.`, -2 / (3 * n - 2), 'The adjugate has −2 at (1, 2), and the determinant is 3n − 2. Divide the two.'],
];

const inheritance = [
  n => [`In a large testcross Aa × aa with complete dominance, how many of ${4 * n} offspring are expected to show the recessive phenotype?`, 2 * n, 'Half the offspring are expected to be aa.'],
  (n, exam) => exam === 'NEET'
    ? [`In Aa × Aa with complete dominance, how many of ${4 * n} offspring are expected to be heterozygous?`, 2 * n, 'The expected genotypic ratio is 1 AA : 2 Aa : 1 aa.']
    : [`In parental cross Aa × aa, how many of ${4 * n} offspring are expected to have genotype Aa?`, 2 * n, 'Half the gametes from Aa carry A. Every gamete from aa carries a.'],
  (n, exam) => exam === 'NEET'
    ? [`Among ${16 * n} offspring from AaBb × AaBb with independent assortment and complete dominance, how many are expected to show exactly one recessive phenotype?`, 6 * n, 'One dominant and one recessive phenotype occurs with probability 2 × (3/4)(1/4) = 6/16.']
    : [`Among ${16 * n} offspring from AaBb × AaBb with independent assortment and complete dominance, how many are expected to show both dominant phenotypes?`, 9 * n, 'Each dominant phenotype has probability 3/4. Multiplying for the two independent traits gives 9/16.'],
];

const waves = [
  n => [`A wave has frequency ${5 * n} Hz and wavelength 2 m. Find its speed (m/s).`, 10 * n, 'Wave speed equals frequency times wavelength.'],
  (n, exam) => exam === 'JEE'
    ? [`Two waves travel at 340 m/s. Their wavelengths are ${(1 + n / 20).toFixed(2)} m and twice that value. Find the ratio of their frequencies f₁/f₂.`, 2, 'Frequency is inversely proportional to wavelength when both wave speeds are equal.']
    : [`A sound wave with frequency ${10 * n} Hz travels at ${20 * n + 100} m/s. Find its wavelength (m), rounded to three decimal places.`, (20 * n + 100) / (10 * n), 'Divide wave speed by frequency.'],
  (n, exam) => exam === 'NEET'
    ? [`An open pipe of length ${(n / 20).toFixed(2)} m has a fundamental frequency f. It is replaced by a closed pipe of the same length. If sound travels at 340 m/s, find the decrease in fundamental frequency (Hz), rounded to three decimal places.`, 1700 / n, 'The open and closed fundamental frequencies are v/(2L) and v/(4L). Their difference is v/(4L).']
    : [`A string fixed at both ends has length ${(n / 20).toFixed(2)} m and fundamental frequency 100 Hz. With tension unchanged, replace it by a string of four times the linear mass density at the same length. Find the new wave speed (m/s).`, 5 * n, 'Initially v = 2Lf = 10n. At fixed tension, quadrupling the linear mass density halves the wave speed.'],
];

const electrochemistry = [
  n => [`How many moles of electrons are required to deposit ${n / 10} mol of copper from Cu²⁺ ions?`, n / 5, 'Each Cu²⁺ ion requires two electrons to form copper metal.'],
  (n, exam) => exam === 'NEET'
    ? [`A current of 2 A flows for ${60 * n} s in an electrolytic cell. Find the charge passed (C).`, 120 * n, 'Multiply the current by the time in seconds.']
    : [`An electrolytic cell passes a charge of ${9650 * n} C through Ag⁺ solution. Find the mass of silver deposited (g). Use F = 96500 C/mol and Ag = 108 g/mol.`, 10.8 * n, 'Divide by F to find the amount of electrons. Ag⁺ requires one electron per ion.'],
  (n, exam) => exam === 'JEE'
    ? [`Two cells in series contain Ag⁺ and Cu²⁺ respectively. The silver cell deposits ${10.8 * n} g Ag. Find the copper deposited (g) if both processes are 100% efficient. Use Ag = 108 and Cu = 64 g/mol.`, 3.2 * n, 'The same amount of charge passes through both. The silver deposit corresponds to n/10 mol electrons, which deposits n/20 mol copper.']
    : [`Electrolysis of Cu²⁺ solution deposits ${3.2 * n} g copper. The current is 5 A and current efficiency is 80%. Find the electrolysis time (s). Use Cu = 64 g/mol and F = 96500 C/mol.`, 2412.5 * n, 'The copper amount is n/20 mol and needs two electrons per ion. Divide the required charge by the effective current 0.80 × 5 A.'],
];

const probability = [
  (n, exam) => exam === 'JEE'
    ? [`A fair integer is selected from 1 to ${4 * n}. How many equally likely outcomes are divisible by 4?`, n, 'The multiples are 4, 8, and so on up to 4n.']
    : [`A bag has ${n} red and ${3 * n + 1} blue balls. Find the probability of red as a percentage, rounded to three decimal places.`, 100 * n / (4 * n + 1), 'Divide the red count by the total and multiply by 100.'],
  n => [`A bag contains ${n} white balls and ${n + 3} black balls. Two are drawn without replacement. Find the probability of drawing white then black as a percentage, rounded to three decimal places.`, 100 * n / (2 * n + 3) * (n + 3) / (2 * n + 2), 'Multiply the white probability on draw one by the black probability after removing one white ball.'],
  (n, exam) => exam === 'JEE'
    ? [`Two balls are drawn without replacement from ${n} red and ${n + 3} blue. Given at least one red was drawn, find the probability both were red as a percentage, rounded to three decimal places.`, 100 * n * (n - 1) / ((2 * n + 3) * (2 * n + 2) - (n + 3) * (n + 2)), 'Divide the number of red-red pairs by the number of all pairs minus blue-blue pairs. The factors of 1/2 cancel.']
    : [`Machine A makes twice as many items as machine B. A rejects ${n / 10}% of its items and B rejects ${(n + 3) / 10}%. Given a randomly chosen item was rejected, what is the probability it came from A, in percent rounded to three decimal places?`, 200 * n / (3 * n + 3), 'By Bayes’ rule, divide A’s share times A’s reject rate by the total reject rate across both machines.'],
];

const flowering = [
  n => [`How many haploid microspores are produced when ${n} pollen mother cells each complete meiosis?`, 4 * n, 'Each microspore mother cell forms a tetrad of four haploid microspores.'],
  (n, exam) => exam === 'NEET'
    ? [`A flowering plant has a somatic chromosome number of ${4 * n}. How many chromosomes are present in its primary endosperm nucleus after normal double fertilisation?`, 6 * n, 'Each sperm or unfused polar nucleus has half the somatic chromosome count. The endosperm nucleus receives three haploid sets.']
    : [`After normal meiosis, ${n} megaspore mother cells each produce a linear tetrad. In a typical Polygonum-type species, how many megaspores in total remain functional?`, n, 'One megaspore per tetrad is functional and the other three degenerate.'],
  (n, exam) => exam === 'NEET'
    ? [`In a diploid flowering plant with ${4 * n} somatic chromosomes, find the combined chromosome count of a normal zygote and primary endosperm nucleus in the same fertilised ovule.`, 10 * n, 'The zygote receives two haploid sets and the endosperm nucleus receives three. Each set contains 2n chromosomes for the given plant.']
    : [`A flower has ${2 * n} ovules. Exactly half undergo normal double fertilisation and each successfully fertilised ovule has one contributing pollen tube. How many male gametes fuse in total?`, 2 * n, 'There are n fertilised ovules. In each, one male gamete fuses with the egg and one participates in triple fusion.'],
];

const topics = [
  ['11', 'Physics', 'Motion in a Straight Line', kinematics],
  ['11', 'Chemistry', 'Some Basic Concepts of Chemistry', moles],
  ['11', 'Mathematics', 'Sets', sets],
  ['11', 'Biology', 'Cell Cycle and Cell Division', cellCycle],
  ['12', 'Physics', 'Current Electricity', circuits],
  ['12', 'Chemistry', 'Solutions', solutions],
  ['12', 'Mathematics', 'Matrices', matrices],
  ['12', 'Biology', 'Principles of Inheritance', inheritance],
  ['11', 'Physics', 'Waves', waves],
  ['12', 'Chemistry', 'Electrochemistry', electrochemistry],
  ['12', 'Mathematics', 'Probability', probability],
  ['12', 'Biology', 'Sexual Reproduction in Flowering Plants', flowering],
];

// Keep one representative of each multistep template in Hard, alongside hand-authored sets.
const lengths = { Easy: 10, Medium: 20, Hard: 1 };
const labels = { Boards: 0, NEET: 1, JEE: 2 };

export const examPractice = topics.flatMap(([grade, subject, chapter, factories], topic) => {
  const exams = subject === 'Biology' ? ['Boards', 'NEET'] : subject === 'Mathematics' ? ['Boards', 'JEE'] : Object.keys(labels);
  const slug = chapter.toLowerCase().replaceAll(' ', '-');
  return exams.flatMap(exam => Object.entries(lengths).flatMap(([difficulty, count], level) =>
    Array.from({ length: count }, (_, index) => {
      // Disjoint parameter sets ensure a question never belongs to two exams.
      const n = 2 + index * 3 + labels[exam];
      const [text, answer, explanation] = factories[level](n, exam);
      const step = Number.isInteger(answer) ? Math.max(1, Math.round(Math.abs(answer) / 4)) : Math.max(0.001, Math.abs(answer) / 4);
      const choices = [answer, answer + step, answer - step, answer + 2 * step].map(value => String(Number(value.toFixed(3))));
      const correct = (index + topic + level) % choices.length;
      const options = choices.map((_, position) => choices[(position - correct + choices.length) % choices.length]);
      return { id: `exam-practice-${grade}-${slug}-${exam}-${difficulty}-${index}`, grade, subject, chapter, exam, difficulty,
        text, options, correct, explanation: `${explanation} Answer: ${choices[0]}.` };
    })
  ));
});
