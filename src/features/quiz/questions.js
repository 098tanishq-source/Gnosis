import { originalQuestions } from './originalQuestions.js';
import { practiceChapters } from './practiceChapters.js';
import { examPractice } from './examPractice.js';
import { canonicalChapter, conceptPractice } from './conceptPractice.js';
import { hardQuestions } from './hardQuestions.js';
import { QUESTIONS } from '../mock-test/questions.js';

const levels = ['Medium', 'Medium', 'Medium', 'Easy', 'Easy', 'Easy', 'Hard',
  'Easy', 'Medium', 'Easy', 'Easy', 'Medium', 'Medium', 'Medium',
  'Easy', 'Easy', 'Medium', 'Medium', 'Medium', 'Hard'];

const bank = originalQuestions.map((q, i) => ({
  id: 'original-' + q.id, grade: '11', subject: q.subject, chapter: q.topic,
  difficulty: levels[i], text: q.question, options: q.options,
  correct: q.correctIndex, explanation: q.explanation,
}));
QUESTIONS.forEach((q, i) => bank.push({
  ...q, id: 'mock-' + i, grade: '11', subject: 'Physics', difficulty: 'Easy',
  chapter: i === 2 ? 'Laws of Motion & Friction' : q.topic,
}));

// Each row supplies the correct choice first. Rotate its position in the published item.
function chapter(grade, subject, name, slug, rows) {
  rows.forEach(([difficulty, text, choices, explanation], i) => {
    const correct = (i + 1) % choices.length;
    const options = choices.map((_, j) => choices[(j - correct + choices.length) % choices.length]);
    bank.push({ id: slug + '-' + i, grade, subject, chapter: name, difficulty, text, options, correct, explanation });
  });
}

chapter('11', 'Biology', 'Cell Cycle and Cell Division', 'division', [
  ['Easy', 'During which phase is nuclear DNA replicated?', ['S phase', 'G1 phase', 'G2 phase', 'Anaphase'], 'S stands for synthesis. Each chromosome is copied into two sister chromatids.'],
  ['Easy', 'What separates during anaphase I of meiosis?', ['Homologous chromosomes', 'Sister chromatids', 'Nucleoli', 'Centromeres of sister chromatids'], 'Homologues move to opposite poles in meiosis I. Sister chromatids separate in meiosis II.'],
  ['Medium', 'A cell has 12 chromosomes in G1. How many chromatids does it have at mitotic metaphase?', ['24', '6', '12', '48'], 'DNA replication produces two chromatids per chromosome. All 12 chromosomes are still present, giving 24 chromatids.'],
  ['Hard', 'A diploid cell in G1 contains 8 pg of nuclear DNA. How much does each daughter nucleus contain after meiosis I?', ['8 pg', '4 pg', '16 pg', '2 pg'], 'Replication raises the total to 16 pg. Homologue separation halves that to 8 pg per nucleus, with sister chromatids still paired.'],
]);
chapter('11', 'Biology', 'Cell Structure', 'cell', [
  ['Easy', 'Which organelle modifies and sorts proteins arriving from the endoplasmic reticulum?', ['Golgi apparatus', 'Nucleolus', 'Lysosome', 'Peroxisome'], 'Transport vesicles deliver proteins to the cis face of the Golgi. Modified proteins are sorted at its trans face.'],
  ['Medium', 'Which pair of organelles contains its own DNA in a typical leaf mesophyll cell?', ['Mitochondria and chloroplasts', 'Golgi bodies and lysosomes', 'Ribosomes and vacuoles', 'Peroxisomes and lysosomes'], 'Both mitochondria and chloroplasts carry genomes and ribosomes inside their double membranes.'],
]);
chapter('12', 'Physics', 'Current Electricity', 'current', [
  ['Easy', 'A 6 Ω resistor is connected across 12 V. What current flows?', ['2 A', '0.5 A', '6 A', '72 A'], 'Ohm’s law gives I = V/R = 12/6 = 2 A.'],
  ['Easy', 'Two 6 Ω resistors are in parallel. Find their equivalent resistance.', ['3 Ω', '12 Ω', '6 Ω', '36 Ω'], 'Their conductances add. 1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω.'],
  ['Medium', 'A wire is stretched uniformly to twice its length at constant volume and resistivity. How does its resistance change?', ['Quadruples', 'Doubles', 'Halves', 'Stays constant'], 'The area halves because volume is fixed. In R = ρL/A, doubling L and halving A multiplies R by four.'],
  ['Hard', 'A cell gives 2 A through 4 Ω and 3 A through 2 Ω. Find its internal resistance.', ['2 Ω', '1 Ω', '3 Ω', '4 Ω'], 'The same emf satisfies 2(4 + r) = 3(2 + r). Solving gives r = 2 Ω and emf = 12 V.'],
]);
chapter('12', 'Physics', 'Wave Optics', 'optics', [
  ['Easy', 'In a double-slit experiment, what happens to fringe spacing when the screen distance doubles?', ['It doubles', 'It halves', 'It quadruples', 'It stays constant'], 'At small angles the spacing is λD/d, directly proportional to screen distance D.'],
  ['Medium', 'Light of wavelength 600 nm illuminates slits 0.30 mm apart. Find the fringe spacing on a screen 2 m away.', ['4 mm', '2 mm', '0.4 mm', '1 mm'], 'The spacing is λD/d = (600 × 10⁻⁹)(2)/(0.30 × 10⁻³) m = 0.004 m.'],
]);
chapter('12', 'Chemistry', 'Chemical Kinetics', 'kinetics', [
  ['Easy', 'Which unit fits a first-order rate constant?', ['s⁻¹', 'mol L⁻¹ s⁻¹', 'L mol⁻¹ s⁻¹', 's'], 'For rate = k[A], dividing concentration per second by concentration gives inverse seconds.'],
  ['Easy', 'A first-order reactant goes through two half-lives. What fraction remains?', ['1/4', '1/2', '3/4', '1/8'], 'The concentration halves twice, leaving (1/2)² = 1/4.'],
  ['Medium', 'Doubling [A] raises the initial rate from 2 to 8 units. For rate = k[A]ⁿ at fixed temperature, find n.', ['2', '1', '3', '4'], 'The rate ratio is 8/2 = 4 = 2ⁿ, so n = 2.'],
  ['Hard', 'A first-order reaction is 75% complete after 20 min. When will it be 93.75% complete?', ['40 min', '25 min', '30 min', '80 min'], '25% remaining is two half-lives, so each is 10 min. 6.25% remaining is 1/16, or four half-lives.'],
]);
chapter('12', 'Chemistry', 'Solutions', 'solutions', [
  ['Easy', 'Which quantity is moles of solute per kilogram of solvent?', ['Molality', 'Molarity', 'Mole fraction', 'Mass fraction'], 'Molality uses solvent mass in kilograms as its denominator.'],
  ['Medium', 'For an ideal solution with a nonvolatile solute of mole fraction 0.20, what is the solvent vapour pressure if its pure vapour pressure is 50 kPa?', ['40 kPa', '10 kPa', '50 kPa', '60 kPa'], 'The solvent mole fraction is 0.80. Raoult’s law gives p = 0.80 × 50 = 40 kPa.'],
]);
chapter('12', 'Mathematics', 'Integrals', 'integrals', [
  ['Easy', 'Evaluate ∫₀¹ 2x dx.', ['1', '2', '0', '1/2'], 'An antiderivative is x². Its change from 0 to 1 is 1.'],
  ['Easy', 'Which function is an antiderivative of cos x?', ['sin x', '−sin x', 'tan x', '−cos x'], 'Differentiating sin x gives cos x.'],
  ['Medium', 'Evaluate ∫₀¹ x/(1 + x²) dx.', ['(ln 2)/2', 'ln 2', '1/2', 'π/4'], 'Put u = 1 + x². The integral becomes half the integral of 1/u from 1 to 2.'],
  ['Hard', 'Evaluate ∫₀¹ x ln(1 + x) dx.', ['1/4', 'ln 2', '1/2', 'ln 2 − 1/2'], 'Integration by parts gives (ln 2)/2 − (1/2)∫₀¹ x²/(1+x) dx. The quotient is x − 1 + 1/(1+x), whose integral is ln 2 − 1/2. Substitution gives 1/4.'],
]);
chapter('12', 'Mathematics', 'Matrices', 'matrices', [
  ['Easy', 'If A is 2 × 3 and B is 3 × 4, what is the order of AB?', ['2 × 4', '3 × 3', '4 × 2', '2 × 3'], 'The inner dimensions match. The product has the rows of A and the columns of B.'],
  ['Medium', 'For a square matrix A satisfying A² = I, which matrix is its inverse?', ['A', '−A', '2A', 'I in every case'], 'An inverse multiplies A on either side to give I. A itself meets both conditions.'],
]);
chapter('12', 'Biology', 'Principles of Inheritance', 'inheritance', [
  ['Easy', 'What is the genotype of a heterozygote at a locus with alleles T and t?', ['Tt', 'TT', 'tt', 'T'], 'A heterozygote has two different alleles at the locus.'],
  ['Easy', 'A test cross mates an individual of unknown genotype to which individual?', ['Homozygous recessive', 'Homozygous dominant', 'Heterozygous dominant', 'Any dominant phenotype'], 'A recessive tester contributes only the recessive allele, allowing offspring phenotypes to reveal the other parent’s gametes under complete dominance.'],
  ['Medium', 'In Aa × Aa with complete dominance, what fraction of offspring with the dominant phenotype are heterozygous?', ['2/3', '1/2', '1/4', '3/4'], 'The genotypes occur as 1 AA : 2 Aa : 1 aa. Two of the three dominant-phenotype offspring are Aa.'],
  ['Hard', 'For independently assorting loci in AaBb × AaBb, what is the probability of homozygosity at exactly one locus?', ['1/2', '1/4', '3/4', '1/8'], 'At each locus the probability of homozygosity is 1/2. Either locus can be the homozygous one, giving 2 × (1/2) × (1/2) = 1/2.'],
]);
chapter('12', 'Biology', 'Ecosystems', 'ecosystems', [
  ['Easy', 'Which organisms fix energy into organic matter at the first trophic level?', ['Primary producers', 'Primary consumers', 'Secondary consumers', 'Detritivores'], 'Primary producers form organic matter from inorganic carbon using light or chemical energy.'],
  ['Medium', 'An ecosystem has gross primary productivity of 900 and producer respiration of 350 in the same units. Find its net primary productivity.', ['550', '1250', '350', '900'], 'Subtract producer respiration from gross primary productivity. NPP = 900 − 350 = 550.'],
]);

for (const entry of practiceChapters) chapter(...entry);

const existing = [...bank.map(question => ({ ...question, exam: 'Boards' })), ...examPractice];
const chapterPoolKey = ({ grade, exam, subject, chapter }) => `${grade}/${exam}/${subject}/${chapter}`;
const authoredHardPools = new Set(hardQuestions.map(chapterPoolKey));
export const questions = [
  ...existing.map(question => ({ ...question, chapter: canonicalChapter(question) }))
    .filter(question => question.difficulty !== 'Hard' || !authoredHardPools.has(chapterPoolKey(question))),
  ...conceptPractice,
  ...hardQuestions,
];
