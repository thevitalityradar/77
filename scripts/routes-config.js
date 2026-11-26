/**
 * Single Source of Truth for all 40 Canonical Routes on 77 Reviews
 * Used by SSG pre-rendering, sitemap generation, and IndexNow submission.
 * Rule: No trailing slashes except homepage '/'.
 * Lastmod dates reflect actual editorial publication and verification timestamps.
 */

import { SITE_URL } from './site-config.js';

export const CANONICAL_ROUTES = [
  // 1. Homepage
  {
    path: '/',
    type: 'home',
    title: '77 Reviews – Evidence-Aware Health, Fitness & Supplement Reviews',
    h1: '77 Reviews – Evidence-Aware Health, Fitness & Supplement Reviews',
    description: 'Independent health, fitness, and dietary supplement editorial publication delivering evidence-backed reviews, comparisons, and clinical buying guides.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },

  // 2–15. 14 Product Reviews
  {
    path: '/review/prodentim-advanced-oral-probiotics-review',
    type: 'review',
    reviewKey: 'prodentim-advanced-oral-probiotics-review',
    title: 'ProDentim Review: Clinical Oral Probiotic Guide (2026)',
    h1: 'ProDentim Review: Clinical Evidence on Oral Probiotics & Teeth (2026)',
    description: 'Clinical investigation of ProDentim oral probiotic chewables. We evaluate 3.5 billion CFU strains, gum microbiome studies, and customer trial results.',
    ogType: 'product',
    lastmod: '2026-10-21'
  },
  {
    path: '/review/phytomem-one-brain-memory-review',
    type: 'review',
    reviewKey: 'phytomem-one-brain-memory-review',
    title: 'PhytoMemone Review: Clinical Memory Evidence (2026)',
    h1: 'PhytoMemone Review: Clinical Analysis & Memory Complex Evidence (2026)',
    description: 'Independent clinical audit of PhytoMemone. We evaluate saffron, berberine, dosage trials, memory kinetics, safety benchmarks, and verified refund terms.',
    ogType: 'product',
    lastmod: '2026-10-21'
  },
  {
    path: '/review/audisoothe-ear-health-tinnitus-drops-review',
    type: 'review',
    reviewKey: 'audisoothe-ear-health-tinnitus-drops-review',
    title: 'AudiSoothe Review: Ear Health & Tinnitus Relief (2026)',
    h1: 'AudiSoothe Review: Clinical Evaluation of Cochlear Ear Drops (2026)',
    description: 'Board-reviewed clinical analysis of AudiSoothe ear drops. We examine cochlear microcirculation, botanical active ingredients, and trial safety data.',
    ogType: 'product',
    lastmod: '2026-10-21'
  },
  {
    path: '/review/prostavive-prostate-health-vitality-review',
    type: 'review',
    reviewKey: 'prostavive-prostate-health-vitality-review',
    title: 'ProstaVive Review: Prostate Health & Nocturia (2026)',
    h1: 'ProstaVive Review: Clinical Botanical Powder Evaluation (2026)',
    description: 'Clinical evaluation of ProstaVive powder for nighttime urinary flow, prostate cellular health, and vitality. Full formula breakdown and refund review.',
    ogType: 'product',
    lastmod: '2026-10-21'
  },
  {
    path: '/review/neuroserge-memory-focus-brain-health-review',
    type: 'review',
    reviewKey: 'neuroserge-memory-focus-brain-health-review',
    title: 'Neuro Serge Review: Brain Memory & Focus Guide (2026)',
    h1: 'Neuro Serge Review: Clinical Analysis of Memory Complex (2026)',
    description: 'Clinical analysis of Neuro Serge nootropic complex. We examine phosphatidylserine, bacopa monnieri, acetylcholine support, and 180-day refund terms.',
    ogType: 'product',
    lastmod: '2026-10-21'
  },
  {
    path: '/review/igenics-vision-breakthrough-eye-health-review',
    type: 'review',
    reviewKey: 'igenics-vision-breakthrough-eye-health-review',
    title: 'iGenics Review: Vision Restoration & Eye Health (2026)',
    h1: 'iGenics Review: Clinical Evaluation of Vision Restoration Formula (2026)',
    description: 'Board-reviewed clinical evaluation of iGenics vision formula. We audit AREDS-2 carotenoids, lutein, zeaxanthin, saffron, and night contrast acuity.',
    ogType: 'product',
    lastmod: '2026-10-23'
  },
  {
    path: '/review/the-genius-song-review',
    type: 'review',
    reviewKey: 'the-genius-song-review',
    title: 'The Genius Song Review: Brainwave Audio Evidence (2026)',
    h1: 'The Genius Song Review: Clinical Audio Frequency & Brainwave Evidence (2026)',
    description: 'Independent clinical audit of The Genius Song 12-minute audio track. We evaluate theta brainwave entrainment, EEG studies, $39 pricing, and refund terms.',
    ogType: 'product',
    lastmod: '2026-10-23'
  },
  {
    path: '/review/visiflora-gut-eye-axis-vision-support-review',
    type: 'review',
    reviewKey: 'visiflora-gut-eye-axis-vision-support-review',
    title: 'VisiFlora Review: Gut-Eye Axis & Vision Support (2026)',
    h1: 'VisiFlora Review: Clinical Gut-Eye Axis & Vision Support Evidence (2026)',
    description: 'Independent clinical audit of VisiFlora 22-in-1 eye supplement. We evaluate AREDS-2 carotenoids, Astaxanthin, the gut-retina axis, $49 pricing, and ClickBank guarantee.',
    ogType: 'product',
    lastmod: '2026-10-23'
  },
  {
    path: '/review/nitric-boost-ultra-blood-flow-stamina-review',
    type: 'review',
    reviewKey: 'nitric-boost-ultra-blood-flow-stamina-review',
    title: 'Nitric Boost Ultra Review: Nitric Oxide & Stamina (2026)',
    h1: 'Nitric Boost Ultra Review: Clinical Nitric Oxide & Blood Flow Evidence (2026)',
    description: 'Clinical evaluation of Nitric Boost Ultra drink mix. We audit Beet Root nitrates, L-Citrulline, Epimedium icariin, blood pressure data, and refund terms.',
    ogType: 'product',
    lastmod: '2026-10-23'
  },
  {
    path: '/review/gluco6-blood-sugar-glut4-metabolism-review',
    type: 'review',
    reviewKey: 'gluco6-blood-sugar-glut4-metabolism-review',
    title: 'Gluco6 Review: GLUT-4 Blood Sugar Support (2026)',
    h1: 'Gluco6 Review: Clinical GLUT-4 Glucose & Sucrase Inhibition Evidence (2026)',
    description: 'Independent clinical evaluation of Gluco6. We audit Sukre (L-arabinose), TeaCrine, Gymnema, Ceylon Cinnamon, Chromium, $39 pricing, and refund terms.',
    ogType: 'product',
    lastmod: '2026-10-24'
  },
  {
    path: '/review/the-pineal-guardian-brain-memory-pineal-review',
    type: 'review',
    reviewKey: 'the-pineal-guardian-brain-memory-pineal-review',
    title: 'The Pineal Guardian Review: Pineal & Memory Drops (2026)',
    h1: 'The Pineal Guardian Review: Clinical Pineal Gland & Memory Drops Evidence (2026)',
    description: 'Independent clinical evaluation of The Pineal Guardian liquid drops. We audit Bacopa, Lion’s Mane, Tamarind fluoride excretion, $39 pricing, and 365-day ClickBank guarantee.',
    ogType: 'product',
    lastmod: '2026-10-24'
  },
  {
    path: '/review/spartamax-male-enhancement-gummies-review',
    type: 'review',
    reviewKey: 'spartamax-male-enhancement-gummies-review',
    title: 'SpartaMax Review: Male Performance Gummies & Stamina (2026)',
    h1: 'SpartaMax Review: Male Enhancement Gummies for Firmness, Stamina & Blood Flow (2026)',
    description: 'Clinical evaluation of SpartaMax chewable black gummies. We analyze L-Arginine, Tongkat Ali, Beet Root nitrates, Epimedium icariin, pricing, and 365-day refund guarantee.',
    ogType: 'product',
    lastmod: '2026-10-25'
  },
  {
    path: '/review/finessa-digestion-gut-liver-cleanse-review',
    type: 'review',
    reviewKey: 'finessa-digestion-gut-liver-cleanse-review',
    title: 'Finessa Review: Digestion, Gut-Liver Axis & Bloating (2026)',
    h1: 'Finessa Review: Clinical Gut-Liver Axis, Bile Flow & Bloating Relief Evidence (2026)',
    description: 'Clinical evaluation of Finessa morning digestive drink powder. We analyze Dandelion, Silymarin, Artichoke, Cascara, 5B CFU probiotics, and 180-day refund guarantee.',
    ogType: 'product',
    lastmod: '2026-10-26'
  },
  {
    path: '/review/java-burn-coffee-metabolism-weight-loss-review',
    type: 'review',
    reviewKey: 'java-burn-coffee-metabolism-weight-loss-review',
    title: 'Java Burn Review: Coffee Metabolism & Fat Loss (2026)',
    h1: 'Java Burn Review: Morning Coffee Ritual for Metabolism & Fat Oxidation (2026)',
    description: 'Clinical evaluation of Java Burn morning coffee ritual drops. We analyze Green Tea EGCG, Chlorogenic Acid, L-Carnitine, L-Theanine, pricing, and 60-day refund guarantee.',
    ogType: 'product',
    lastmod: '2026-10-26'
  },

  // 16–25. 10 Clinical Research Articles
  {
    path: '/article/brain-glucose-metabolism-saffron-berberine-cognitive-health',
    type: 'article',
    articleKey: 'brain-glucose-metabolism-saffron-berberine-cognitive-health',
    title: 'Brain Glucose & Saffron: Clinical Cognitive Guide',
    h1: 'Brain Glucose Metabolism, Saffron & Berberine in Cognitive Health',
    description: 'Clinical research on brain glucose kinetics, saffron crocins, and berberine AMPK activation for neuro-metabolic protection and memory consolidation.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/oral-microbiome-probiotics-periodontal-health-science',
    type: 'article',
    articleKey: 'oral-microbiome-probiotics-periodontal-health-science',
    title: 'Oral Microbiome & Probiotics: Periodontal Health',
    h1: 'The Oral Microbiome: Probiotic Strains & Periodontal Health Science',
    description: 'Clinical analysis of oral microflora equilibrium, probiotic repopulation, salivary pH buffering, and periodontal tissue resilience in adults.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/auditory-nerve-hyperactivity-cochlear-microcirculation-tinnitus',
    type: 'article',
    articleKey: 'auditory-nerve-hyperactivity-cochlear-microcirculation-tinnitus',
    title: 'Auditory Nerve & Cochlear Microcirculation Science',
    h1: 'Auditory Nerve Hyperactivity & Cochlear Microcirculation Science',
    description: 'Medical review of cochlear stria vascularis microcirculation, neural hyperactivity mechanisms in tinnitus, and evidence-graded botanical agents.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/prostate-cellular-health-nocturia-urinary-flow-science',
    type: 'article',
    articleKey: 'prostate-cellular-health-nocturia-urinary-flow-science',
    title: 'Prostate Health & Nocturia: Clinical Mechanisms',
    h1: 'Prostate Cellular Health, Nocturia & Urinary Flow Science',
    description: 'Physiological review of benign prostate tissue inflammation, detrusor bladder muscle dynamics, and evidence-based botanical extracts for flow.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/neuro-immune-microglia-synaptic-plasticity-science',
    type: 'article',
    articleKey: 'neuro-immune-microglia-synaptic-plasticity-science',
    title: 'Neuro-Immune Health & Microglia: Synaptic Science',
    h1: 'Neuro-Immune Modulation, Microglia & Synaptic Plasticity Science',
    description: 'Mechanistic synthesis of microglial activation, neuro-inflammatory cascades, dendritic arborization, and phospholipid kinetic support for recall.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/macular-carotenoids-retinal-photoreceptor-science',
    type: 'article',
    articleKey: 'macular-carotenoids-retinal-photoreceptor-science',
    title: 'Macular Carotenoids & Retinal Photoreceptor Guide',
    h1: 'Macular Carotenoids & Retinal Photoreceptor Health Science',
    description: 'Ophthalmic research on lutein, zeaxanthin, and meso-zeaxanthin optical filtering against blue light and oxidative damage in human photoreceptors.',
    ogType: 'article',
    lastmod: '2026-10-21'
  },
  {
    path: '/article/pineal-gland-calcification-fluoride-circadian-cognition-science',
    type: 'article',
    articleKey: 'pineal-gland-calcification-fluoride-circadian-cognition-science',
    title: 'Pineal Calcification & Fluoride: Clinical Science Guide',
    h1: 'Pineal Gland Calcification, Fluoride Clearance & Circadian Cognitive Science',
    description: 'Clinical research on epithalamic calcification, fluoride excretion trials with tamarind, and sublingual nootropics (Lion’s Mane, Bacopa) for memory and sleep.',
    ogType: 'article',
    lastmod: '2026-10-24'
  },
  {
    path: '/article/erectile-firmness-nitric-oxide-endothelial-male-vitality-science',
    type: 'article',
    articleKey: 'erectile-firmness-nitric-oxide-endothelial-male-vitality-science',
    title: 'Male Firmness & Nitric Oxide: Clinical Science Guide',
    h1: 'Restoring Male Firmness & Stamina: Endothelial Nitric Oxide & Cavernosal Perfusion',
    description: 'Clinical research on eNOS uncoupling, cavernosal smooth muscle cGMP signaling, Beet Root dietary nitrates, and Icariin PDE5 inhibition for male vitality.',
    ogType: 'article',
    lastmod: '2026-10-25'
  },
  {
    path: '/article/gut-liver-axis-bile-flow-bloating-motility-science',
    type: 'article',
    articleKey: 'gut-liver-axis-bile-flow-bloating-motility-science',
    title: 'The Gut-Liver Axis & Bile Flow: Clinical Digestion Guide',
    h1: 'The Gut-Liver Axis: Bile Synthesis, Intestinal Motility & Bloating Relief Science',
    description: 'Clinical research on hepatic bile acid synthesis, migrating motor complex (MMC) motility, and multi-strain probiotics for bloating and gut transit time.',
    ogType: 'article',
    lastmod: '2026-10-26'
  },
  {
    path: '/article/coffee-metabolic-synergy-chlorogenic-acid-fat-oxidation',
    type: 'article',
    articleKey: 'coffee-metabolic-synergy-chlorogenic-acid-fat-oxidation',
    title: 'Coffee Metabolic Synergy & Fat Oxidation: Clinical Guide',
    h1: 'Coffee Metabolic Synergy: How Chlorogenic Acid, EGCG & Caffeine Upregulate Fat Oxidation',
    description: 'Clinical research on caffeine-polyphenol thermogenesis, chlorogenic acid glucose blunting, L-carnitine mitochondrial shuttling, and L-theanine alpha waves.',
    ogType: 'article',
    lastmod: '2026-10-26'
  },

  // 26–29. 4 Category Hubs
  {
    path: '/category/health-wellness',
    type: 'category',
    categoryKey: 'health-wellness',
    title: 'Health & Wellness Reviews: Clinical Research Hub',
    h1: 'Health & Wellness: Clinical Evidence & Product Reviews',
    description: 'Evidence-based investigations, clinical benchmarks, and independent product reviews across integrative health, preventive wellness, and nutrition.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },
  {
    path: '/category/fitness-sports',
    type: 'category',
    categoryKey: 'fitness-sports',
    title: 'Fitness & Sports Nutrition: Clinical Product Hub',
    h1: 'Fitness & Sports Nutrition: Evidence Reviews & Science',
    description: 'Scientific reviews and evidence-based evaluations of athletic supplements, performance ergogenics, recovery compounds, and sports nutrition.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },
  {
    path: '/category/supplements-nutrition',
    type: 'category',
    categoryKey: 'supplements-nutrition',
    title: 'Dietary Supplements & Nutrition: Research Reviews',
    h1: 'Dietary Supplements & Nutrition: Clinical Evaluations',
    description: 'Rigorous analysis of dietary supplements, botanical extracts, vitamins, and clinical formulations evaluated by our scientific medical board.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },
  {
    path: '/category/product-reviews-comparisons',
    type: 'category',
    categoryKey: 'product-reviews-comparisons',
    title: 'Product Reviews & Comparisons: Evidence Matrix',
    h1: 'Product Reviews & Formulation Comparisons',
    description: 'Transparent, evidence-ranked comparisons and independent evaluations of top dietary supplements and wellness products available in the US.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },

  // 30–31. 2 Interactive Tools
  {
    path: '/comparisons',
    type: 'tool',
    toolKey: 'comparisons',
    title: 'Supplement Comparisons: Head-to-Head Evidence',
    h1: 'Evidence-Based Supplement Formulation Comparisons',
    description: 'Side-by-side formulation matrix comparing leading health supplements on clinical evidence grades, ingredient dosages, and cost per serving.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },
  {
    path: '/ingredients',
    type: 'tool',
    toolKey: 'ingredients',
    title: 'Supplement Ingredients Index: Clinical Dosages',
    h1: 'Scientific Supplement Ingredient Evidence Database',
    description: 'Comprehensive clinical evidence database of dietary supplement ingredients, standard effective dosages, scientific mechanisms, and study data.',
    ogType: 'website',
    lastmod: '2026-10-26'
  },

  // 32–40. 9 Institutional, Legal & Trust Pages
  {
    path: '/about',
    type: 'legal',
    legalKey: 'about',
    title: 'About 77 Reviews: Editorial Standards & Mission',
    h1: 'About 77 Reviews: Independent Scientific Health Editorial',
    description: 'Learn about 77 Reviews, our independent editorial mission, clinical research standards, and commitment to evidence-based health consumer reporting.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/editorial-policy',
    type: 'legal',
    legalKey: 'editorial-policy',
    title: 'Editorial Policy & Fact-Checking: 77 Reviews',
    h1: 'Editorial Policy, Fact-Checking & Review Standards',
    description: 'Our comprehensive editorial governance, PubMed citation protocol, fact-checking methodology, and medical review requirements for all publications.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/methodology',
    type: 'legal',
    legalKey: 'methodology',
    title: 'Clinical Review Methodology: 77 Reviews Standards',
    h1: 'Scientific Review & Product Evaluation Methodology',
    description: 'Our 5-tier evidence grading hierarchy, clinical trial scrutiny standards, laboratory purity audits, and formulation ranking methodology.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/medical-review',
    type: 'legal',
    legalKey: 'medical-review',
    title: 'Medical Review Board: Certified Clinical Experts',
    h1: 'Medical Review Board & Clinical Research Council',
    description: 'Meet the physicians, pharmacologists, and registered dietitians who audit 77 Reviews content for clinical accuracy, safety, and contraindications.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/affiliate-disclosure',
    type: 'legal',
    legalKey: 'affiliate-disclosure',
    title: 'Affiliate & Commercial Disclosure: 77 Reviews',
    h1: 'Affiliate Disclosure & Commercial Independence Policy',
    description: 'Complete transparency regarding our affiliate partnerships, FTC compliance, commercial independence pledge, and editorial firewall policies.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/corrections',
    type: 'legal',
    legalKey: 'corrections',
    title: 'Corrections & Updates Policy: 77 Reviews',
    h1: 'Editorial Corrections & Content Update Policy',
    description: 'Our transparent public corrections policy, version tracking standards, and protocol for addressing reader and researcher feedback.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/contact',
    type: 'legal',
    legalKey: 'contact',
    title: 'Contact 77 Reviews: Editorial & Clinical Desk',
    h1: 'Contact 77 Reviews: Editorial & Research Desk',
    description: 'Contact the editorial desk, clinical research board, and compliance team at 77 Reviews for inquiries, corrections, or media requests.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/privacy',
    type: 'legal',
    legalKey: 'privacy',
    title: 'Privacy Policy: Data Protection & 77 Reviews',
    h1: 'Privacy Policy & Data Protection Practices',
    description: 'Our transparent data protection practices, cookie policy, consumer rights, and security protocols in compliance with US privacy regulations.',
    ogType: 'website',
    lastmod: '2026-10-21'
  },
  {
    path: '/terms',
    type: 'legal',
    legalKey: 'terms',
    title: 'Terms of Service: User Agreement & 77 Reviews',
    h1: 'Terms of Service & Health Disclaimer Agreement',
    description: 'Terms of service, medical disclaimer, and conditions governing the use of 77 Reviews editorial content and interactive health comparison tools.',
    ogType: 'website',
    lastmod: '2026-10-21'
  }
];

export function getCanonicalUrl(path) {
  if (path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.replace(/\/+$/, '')}`;
}
