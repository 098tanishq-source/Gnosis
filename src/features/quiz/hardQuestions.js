import { lawsOfMotion, potentialAndCapacitance } from './hardBoards.js';
import { ecosystem, probability } from './hardBoardsAdditional.js';
import { derivatives, differentialEquations, equilibrium, photosynthesis } from './hardBoardsApplications.js';
import { redox, solutions } from './hardBoardsChemistry.js';
import { currentElectricity as boardsCurrentElectricity } from './hardBoardsCircuits.js';
import { mechanicalSolids } from './hardBoardsSolids.js';
import { matrixApplications } from './hardBoardsMatrices.js';
import { setApplications } from './hardBoardsSets.js';
import { linearProgramming } from './hardBoardsLinearProgramming.js';
import { currentElectricity, straightLineMotion } from './hardJee.js';
import { basicChemistry, matrices } from './hardJeeAdditional.js';
import { conditionalProbability, kinetics, permutations } from './hardJeeApplications.js';
import { alternatingCurrentProblems } from './hardJeeAlternating.js';
import { differentialProblems } from './hardJeeDifferential.js';
import { determinantProblems } from './hardJeeDeterminants.js';
import { electrochemicalCalculations } from './hardJeeElectrochemistry.js';
import { gravitation, integrals, opticalInterference, rotation } from './hardJeeNumericals.js';
import { workEnergyPower } from './hardJeeWorkEnergy.js';
import { sequenceProblems } from './hardJeeSequences.js';
import { vectorProblems } from './hardJeeVectors.js';
import { trigonometricProblems } from './hardJeeTrigonometry.js';
import { biologicalClassification, inheritance } from './hardNeet.js';
import { electrochemistry, plantKingdom } from './hardNeetAdditional.js';
import { fluids, humanReproduction, waveOptics } from './hardNeetApplications.js';
import { breathing, cellDivision, locomotion, molecularInheritance } from './hardNeetBiology.js';
import { bodyFluids } from './hardNeetCirculation.js';
import { biodiversityConservation } from './hardNeetConservation.js';
import { excretoryProducts } from './hardNeetExcretion.js';

const sets = [
  ['11', 'Boards', 'Physics', 'Laws Of Motion', 'boards-laws-of-motion', lawsOfMotion],
  ['11', 'Boards', 'Physics', 'Mechanical Properties Of Solids', 'boards-mechanical-solids', mechanicalSolids],
  ['11', 'Boards', 'Mathematics', 'Probability', 'boards-probability', probability],
  ['11', 'Boards', 'Mathematics', 'Sets', 'boards-sets', setApplications],
  ['11', 'Boards', 'Chemistry', 'Equilibrium', 'boards-equilibrium', equilibrium],
  ['11', 'Boards', 'Chemistry', 'Redox Reactions', 'boards-redox', redox],
  ['11', 'Boards', 'Biology', 'Photosynthesis in Higher Plants', 'boards-photosynthesis', photosynthesis],
  ['12', 'Boards', 'Physics', 'Electrostatic Potential And Capacitance', 'boards-potential', potentialAndCapacitance],
  ['12', 'Boards', 'Physics', 'Current Electricity', 'boards-current-electricity', boardsCurrentElectricity],
  ['12', 'Boards', 'Biology', 'Ecosystem', 'boards-ecosystem', ecosystem],
  ['12', 'Boards', 'Mathematics', 'Application of Derivatives', 'boards-derivatives', derivatives],
  ['12', 'Boards', 'Mathematics', 'Matrices', 'boards-matrices', matrixApplications],
  ['12', 'Boards', 'Mathematics', 'Linear Programming', 'boards-linear-programming', linearProgramming],
  ['12', 'Boards', 'Mathematics', 'Differential Equations', 'boards-differential-equations', differentialEquations],
  ['12', 'Boards', 'Chemistry', 'Solutions', 'boards-solutions', solutions],
  ['11', 'JEE', 'Physics', 'Motion in a straight line', 'jee-straight-line-motion', straightLineMotion],
  ['11', 'JEE', 'Physics', 'Gravitation', 'jee-gravitation', gravitation],
  ['11', 'JEE', 'Physics', 'Work, Energy and Power', 'jee-work-energy-power', workEnergyPower],
  ['11', 'JEE', 'Physics', 'System of Particles and Rotational Motion', 'jee-rotation', rotation],
  ['11', 'JEE', 'Chemistry', 'Some Basic Concepts Of Chemistry', 'jee-basic-chemistry', basicChemistry],
  ['11', 'JEE', 'Mathematics', 'Permutations and Combinations', 'jee-permutations', permutations],
  ['11', 'JEE', 'Mathematics', 'Sequences and Series', 'jee-sequences-series', sequenceProblems],
  ['11', 'JEE', 'Mathematics', 'Trigonometric Functions', 'jee-trigonometric-functions', trigonometricProblems],
  ['12', 'JEE', 'Physics', 'Current Electricity', 'jee-current-electricity', currentElectricity],
  ['12', 'JEE', 'Physics', 'Alternating Current', 'jee-alternating-current', alternatingCurrentProblems],
  ['12', 'JEE', 'Mathematics', 'Matrices', 'jee-matrices', matrices],
  ['12', 'JEE', 'Mathematics', 'Determinants', 'jee-determinants', determinantProblems],
  ['12', 'JEE', 'Chemistry', 'Chemical Kinetics', 'jee-kinetics', kinetics],
  ['12', 'JEE', 'Chemistry', 'Electrochemistry', 'jee-electrochemistry', electrochemicalCalculations],
  ['12', 'JEE', 'Mathematics', 'Probability', 'jee-conditional-probability', conditionalProbability],
  ['12', 'JEE', 'Mathematics', 'Integrals', 'jee-integrals', integrals],
  ['12', 'JEE', 'Mathematics', 'Vector Algebra', 'jee-vector-algebra', vectorProblems],
  ['12', 'JEE', 'Mathematics', 'Differential Equations', 'jee-differential-equations', differentialProblems],
  ['12', 'JEE', 'Physics', 'Wave Optics', 'jee-wave-optics', opticalInterference],
  ['11', 'NEET', 'Biology', 'Biological Classification', 'neet-classification', biologicalClassification],
  ['11', 'NEET', 'Biology', 'Plant Kingdom', 'neet-plant-kingdom', plantKingdom],
  ['11', 'NEET', 'Biology', 'Breathing and Exchange of Gases', 'neet-breathing', breathing],
  ['11', 'NEET', 'Biology', 'Body Fluids and Circulation', 'neet-body-fluids', bodyFluids],
  ['11', 'NEET', 'Biology', 'Excretory Products and Their Elimination', 'neet-excretory-products', excretoryProducts],
  ['11', 'NEET', 'Biology', 'Locomotion and Movement', 'neet-locomotion', locomotion],
  ['11', 'NEET', 'Biology', 'Cell Cycle and Cell Division', 'neet-cell-division', cellDivision],
  ['11', 'NEET', 'Physics', 'Mechanical Properties Of Fluids', 'neet-fluids', fluids],
  ['12', 'NEET', 'Biology', 'Principles Of Inheritance And Variation', 'neet-inheritance', inheritance],
  ['12', 'NEET', 'Biology', 'Human Reproduction', 'neet-human-reproduction', humanReproduction],
  ['12', 'NEET', 'Biology', 'Molecular Basis of Inheritance', 'neet-molecular-inheritance', molecularInheritance],
  ['12', 'NEET', 'Biology', 'Biodiversity and Conservation', 'neet-biodiversity-conservation', biodiversityConservation],
  ['12', 'NEET', 'Chemistry', 'Electrochemistry', 'neet-electrochemistry', electrochemistry],
  ['12', 'NEET', 'Physics', 'Wave Optics', 'neet-wave-optics', waveOptics],
];

export const hardQuestions = sets.flatMap(([grade, exam, subject, chapter, id, rows]) =>
  rows.map(([text, answer, distractors, explanation], index) => {
    const options = [...distractors];
    const correct = (index * 7 + chapter.length) % 4;
    options.splice(correct, 0, answer);
    return { id: `hard-${id}-${index + 1}`, grade, exam, subject, chapter, difficulty: 'Hard', text, options, correct, explanation };
  }));
