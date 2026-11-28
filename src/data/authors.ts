import { Author, Reviewer } from '../types';
import marcusPortrait from '../assets/images/author_marcus_vance_1795876669471.jpg';
import elenaPortrait from '../assets/images/author_elena_rostova_1795876670408.jpg';
import julianPortrait from '../assets/images/reviewer_julian_mercer_1795876670531.jpg';
import sarahPortrait from '../assets/images/reviewer_sarah_jenkins_1795876670938.jpg';

export const AUTHORS: Author[] = [
  {
    id: 'author-marcus-vance',
    name: 'Marcus Vance, MS, CSCS',
    role: 'Senior Health & Fitness Editor',
    title: 'Exercise Physiologist & Science Writer',
    credentials: 'MS in Exercise Science (Penn State), NSCA Certified Strength & Conditioning Specialist',
    bio: 'Marcus has covered human biomechanics, supplement clinical trials, and recovery technologies for over eight years. He specializes in evaluating commercial marketing claims against published peer-reviewed human trials.',
    avatarUrl: marcusPortrait,
    articlesCount: 42
  },
  {
    id: 'author-elena-rostova',
    name: 'Dr. Elena Rostova, PhD',
    role: 'Lead Nutrition & Biochemical Analyst',
    title: 'Nutritional Biochemist & Research Editor',
    credentials: 'PhD in Nutritional Biochemistry (Cornell University), Member of the American Society for Nutrition',
    bio: 'Dr. Rostova evaluates ingredient purity, bioavailability mechanisms, and synergistic interactions in dietary supplements. She previously served as an academic researcher investigating micronutrient transport mechanisms.',
    avatarUrl: elenaPortrait,
    articlesCount: 38
  }
];

export const REVIEWERS: Reviewer[] = [
  {
    id: 'rev-dr-julian-mercer',
    name: 'Dr. Julian Mercer, MD',
    title: 'Internal Medicine & Preventative Cardiology',
    credentials: 'MD (Johns Hopkins University School of Medicine), Board-Certified Internist',
    institution: 'Metropolitan Health Sciences Alliance',
    specialty: 'Cardiovascular Risk & Dietary Compound Safety',
    role: 'Medical Reviewer',
    bio: 'Dr. Mercer conducts clinical medical reviews for 77 Reviews content touching cardiovascular markers, metabolic health, and supplement contraindications. His reviews ensure zero unsubstantiated disease-treatment claims are published.',
    avatarUrl: julianPortrait
  },
  {
    id: 'rev-sarah-jenkins',
    name: 'Sarah Jenkins, MS, RD, CSSD',
    title: 'Board Certified Sports Dietitian',
    credentials: 'MS in Clinical Dietetics, Registered Dietitian (Commission on Dietetic Registration), CSSD',
    institution: 'Collegiate Performance Nutrition Advisory',
    specialty: 'Sports Supplement Safety & WADA/NSF Banned Substances',
    role: 'Registered Dietitian',
    bio: 'Sarah reviews supplement formulation records, third-party purity documentation, and electrolyte/macronutrient guides to ensure adherence to established dietary reference intakes and anti-doping standards.',
    avatarUrl: sarahPortrait
  }
];

export const getAuthorById = (id: string) => AUTHORS.find(a => a.id === id) || AUTHORS[0];
export const getReviewerById = (id?: string) => (id ? REVIEWERS.find(r => r.id === id) : undefined);
