import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductRecord } from '../types';
import { Scale, ExternalLink, Award, ShieldCheck } from 'lucide-react';
import { AffiliateDisclosureBanner } from '../components/AffiliateDisclosureBanner';
import { MedicalDisclaimerBox } from '../components/MedicalDisclaimerBox';

interface ComparisonToolPageProps {
  onNavigate: (path: string) => void;
  onOpenComplianceAudit: (product: ProductRecord) => void;
}

type ProductMatrixKey = 'phytomem' | 'prodentim' | 'audisoothe' | 'prostavive' | 'neuroserge';

interface ComparisonBaseline {
  name: string;
  type: string;
  priceRange: string;
  costPerDay: string;
  activeApproach: string;
  metabolicAction: string;
  antioxidantSupport: string;
  sideEffectRisk: string;
  guarantee: string;
  verdict: string;
}

const PRODUCT_MATRIX_DETAILS: Record<
  ProductMatrixKey,
  {
    approach: string;
    activeFormulation: string;
    biologicalAction: string;
    dailyCost: string;
    verdict: string;
  }
> = {
  phytomem: {
    approach: 'Dual-Defense Botanical Complex (Saffron + Berberine AMPK)',
    activeFormulation:
      '30mg Saffron (standardized), 200mg Berberine HCl, Ceylon Cinnamon, Banaba, Fucoxanthin',
    biologicalAction:
      'Scavenges cerebral free radicals while activating AMPK to optimize cellular brain glucose uptake.',
    dailyCost: '$1.63 / day (in 6-bottle bundle)',
    verdict:
      'Recommended for adults seeking steady cognitive endurance, working memory clarity, and cellular brain fuel without artificial stimulants.'
  },
  prodentim: {
    approach: '3.5 Billion CFU Oral Probiotic Chewables (Flora Repopulation)',
    activeFormulation:
      '3.5B CFU (L. paracasei, B. lactis BL-04, L. reuteri) + Inulin Prebiotic & Malic Acid',
    biologicalAction:
      'Directly recolonizes oral epithelium, crowding out volatile sulfur compound-producing anaerobes.',
    dailyCost: '$1.63 / day (in 6-bottle bundle)',
    verdict:
      'Recommended for individuals looking to address the ecological root cause of breath odor and gum sensitivity rather than temporarily masking it.'
  },
  audisoothe: {
    approach: 'Sublingual Botanical Liquid Drops (Neuro-Vascular Support)',
    activeFormulation:
      'GABA, Standardized Ginkgo Biloba, Vinpocetine, Grape Seed Extract, Green Tea (EGCG), Magnesium',
    biologicalAction:
      'Calms hyperactive auditory nerve signaling via GABA while supporting cochlear microvascular perfusion.',
    dailyCost: '$1.63 / day (in 6-bottle bundle)',
    verdict:
      'Recommended for adults with ear ringing, hissing, or auditory fatigue seeking non-invasive sublingual microvascular support.'
  },
  prostavive: {
    approach: "Multi-Pathway Soluble Powder (Men's Prostate & Pelvic Flow)",
    activeFormulation:
      'Boron, Tongkat Ali, Ashwagandha, Fenugreek, Panax Ginseng, Maca Root, Artichoke & Nettle Root',
    biologicalAction:
      'Supports prostate stromal cellular balance, smooth muscle relaxation, and healthy nocturnal urinary clearance.',
    dailyCost: '$1.63 / day (in 6-bottle bundle)',
    verdict:
      'Recommended for men aged 45+ seeking fewer nighttime bathroom trips, stronger urinary stream, and clean hormone metabolism.'
  },
  neuroserge: {
    approach: '7-Compound Sublingual Neuro-Immune & Synaptic Complex',
    activeFormulation:
      'Phosphatidylserine, Huperzine A, Bacopa Monnieri, Ginkgo Biloba, Bilberry, Olive Leaf, GABA',
    biologicalAction:
      'Protects synaptic acetylcholine signaling and dampens microglial neuro-inflammation without stimulants.',
    dailyCost: '$1.63 / day (in 6-bottle bundle)',
    verdict:
      'Recommended for adults wanting calm focus, recall protection, and blood-brain barrier antioxidant defense without caffeine crashes.'
  }
};

export const ComparisonToolPage: React.FC<ComparisonToolPageProps> = ({
  onNavigate,
  onOpenComplianceAudit
}) => {
  const phytomemone = PRODUCTS[0];
  const prodentim = PRODUCTS[1] || PRODUCTS[0];
  const audisoothe = PRODUCTS[2] || PRODUCTS[0];
  const prostavive =
    PRODUCTS.find((p) => p.id === 'prod-prostavive-prostate-vitality') ||
    PRODUCTS[3] ||
    PRODUCTS[0];
  const neuroserge =
    PRODUCTS.find((p) => p.id === 'prod-neuroserge-memory-complex') ||
    PRODUCTS[4] ||
    PRODUCTS[0];

  const [activeProductKey, setActiveProductKey] = useState<ProductMatrixKey>('phytomem');
  const [selectedBaseline, setSelectedBaseline] = useState<string>('default');

  const currentProduct =
    activeProductKey === 'phytomem'
      ? phytomemone
      : activeProductKey === 'prodentim'
      ? prodentim
      : activeProductKey === 'audisoothe'
      ? audisoothe
      : activeProductKey === 'prostavive'
      ? prostavive
      : neuroserge;

  const affiliateLink = currentProduct.affiliateUrl;
  const currentMatrixInfo = PRODUCT_MATRIX_DETAILS[activeProductKey];

  const phytomemComparisons: Record<string, ComparisonBaseline> = {
    caffeine: {
      name: 'Generic Caffeine-Heavy Smart Drug / Nootropic',
      type: 'Central Nervous System (CNS) Stimulant',
      priceRange: '$35 – $65 per bottle',
      costPerDay: '$1.20 – $2.10',
      activeApproach: 'High-dose anhydrous caffeine (150mg–250mg) + synthetic L-Theanine',
      metabolicAction: 'Blocks adenosine receptors temporarily; does not increase neuronal glucose uptake',
      antioxidantSupport: 'Minimal or none; no standardized saffron crocins',
      sideEffectRisk: 'Afternoon energy crash, tolerance buildup, jitters, elevated heart rate, sleep disruption',
      guarantee: 'Standard 14–30 day return window (unopened bottles only)',
      verdict: 'Produces a rapid spike in alertness that masks fatigue, but leaves underlying neuronal energy deficits unaddressed.'
    },
    ginkgo: {
      name: 'Single-Herb Ginkgo Biloba / Generic Store Brand',
      type: 'Single-Botanical Herbal Extract',
      priceRange: '$15 – $30 per bottle',
      costPerDay: '$0.50 – $1.00',
      activeApproach: 'Unstandardized Ginkgo biloba leaf extract (60mg–120mg)',
      metabolicAction: 'Mild peripheral circulation support; zero AMPK glucose pathway activation',
      antioxidantSupport: 'Modest flavonoid content; lacking marine carotenoids and saffron',
      sideEffectRisk: 'Mild gastrointestinal upset; generally low stimulant risk',
      guarantee: 'Store credit or 30-day unopened exchange policy',
      verdict: 'Inexpensive and gentle, but lacks the multi-compound synergy and glucose metabolism pathways needed for noticeable working memory support.'
    }
  };

  const prodentimComparisons: Record<string, ComparisonBaseline> = {
    mouthwash: {
      name: 'Alcohol-Based Antiseptic Mouthwash',
      type: 'Topical Chemical Sterilization Rinse',
      priceRange: '$7 – $14 per bottle',
      costPerDay: '$0.25 – $0.50',
      activeApproach: 'Denatured alcohol (20%+) + chlorhexidine or cetylpyridinium chloride',
      metabolicAction: 'Kills bacteria non-selectively; triggers rebound dry mouth and anaerobic overgrowth',
      antioxidantSupport: 'None; acidic pH can erode enamel with repeated exposure',
      sideEffectRisk: 'Burning sensation, loss of taste, chronic dry mouth, mucosal irritation',
      guarantee: 'Retail store return only',
      verdict: 'Provides immediate chemical freshness for 10 minutes, but destroys beneficial barrier bacteria and triggers worse rebound morning breath.'
    },
    digestive_capsules: {
      name: 'Generic Digestive Gut Probiotic Capsules',
      type: 'Enteric Gastrointestinal Capsules',
      priceRange: '$25 – $45 per bottle',
      costPerDay: '$0.85 – $1.50',
      activeApproach: 'Swallowed capsule designed to bypass stomach acid into the large intestine',
      metabolicAction: 'Colonizes lower gut microflora; zero bacterial adhesion to teeth or gums',
      antioxidantSupport: 'Beneficial for intestinal transit, but irrelevant to oral microbiome',
      sideEffectRisk: 'Mild initial digestive adaptation',
      guarantee: 'Manufacturer 30-day guarantee',
      verdict: 'Excellent for general digestive regularity, but swallowed capsules provide zero contact with teeth crevices, gums, or lingual biofilms.'
    }
  };

  const audisootheComparisons: Record<string, ComparisonBaseline> = {
    ear_drops: {
      name: 'External Homeopathic Tinnitus Ear Drops / Oils',
      type: 'Topical External Ear Canal Drops',
      priceRange: '$15 – $25 per bottle',
      costPerDay: '$0.50 – $0.80',
      activeApproach: 'Mustard oil, garlic oil, or diluted botanical drops placed directly into outer ear canal',
      metabolicAction: 'Moisturizes outer skin of ear canal; cannot cross intact eardrum to reach inner ear nerves',
      antioxidantSupport: 'Zero inner ear delivery; zero capillary circulation absorption',
      sideEffectRisk: 'Clogged sensation, potential earwax impaction, canal irritation',
      guarantee: 'Retail drugstore return only',
      verdict: 'Useful for minor outer ear dryness, but cannot reach the cochlea or quiet central auditory nerve hyperactivity.'
    },
    ginkgo_zinc: {
      name: 'Generic Ginkgo & Zinc Oral Tablets',
      type: 'Compressed Solid Dietary Tablets',
      priceRange: '$18 – $35 per bottle',
      costPerDay: '$0.60 – $1.15',
      activeApproach: 'Swallowed tablets of standard ginkgo and zinc gluconate',
      metabolicAction: 'Subject to stomach acid and liver first-pass metabolism; lacks inhibitory GABA calming action',
      antioxidantSupport: 'Moderate systemic antioxidant support; slower tissue uptake',
      sideEffectRisk: 'Occasional mild stomach upset from compressed binders and fillers',
      guarantee: 'Standard 30-day store policy',
      verdict: 'Provides basic vascular support, but lacks sublingual speed, GABAergic neural calming, and high-potency bioflavonoid synergy.'
    }
  };

  const prostaviveComparisons: Record<string, ComparisonBaseline> = {
    saw_palmetto: {
      name: 'Generic Saw Palmetto (Serenoa repens) Softgels',
      type: 'Single-Herb Compressed Softgels',
      priceRange: '$18 – $30 per bottle',
      costPerDay: '$0.60 – $1.00',
      activeApproach: 'Fatty acid extracts of saw palmetto berries in standard capsule carriers',
      metabolicAction: 'Mild competitive 5-AR inhibition; lacks Boron SHBG modulation, adaptogens, or nitric oxide drivers',
      antioxidantSupport: 'Low; lacks cellular polyphenols or chelated zinc cofactors',
      sideEffectRisk: 'Mild GI discomfort; capsule fillers and plasticizers',
      guarantee: 'Standard 30-day retail return',
      verdict: 'A common basic single-ingredient herb, but trials show mixed efficacy without multi-pathway botanical synergy or pelvic smooth muscle relaxants.'
    },
    beta_sitosterol: {
      name: 'Commercial Beta-Sitosterol Prostate Formula',
      type: 'Plant Sterol Solid Caplets',
      priceRange: '$35 – $55 per bottle',
      costPerDay: '$1.15 – $1.80',
      activeApproach: 'Phytosterol ester blend targeting urinary stream parameters',
      metabolicAction: 'Supports basic urinary flow velocity, but does not provide Boron, Ashwagandha, or adaptogenic nocturnal calming',
      antioxidantSupport: 'Minimal broad-spectrum antioxidant defense for prostatic epithelial cells',
      sideEffectRisk: 'Occasional digestive bloating or constipation',
      guarantee: 'Varies by brand (often 30–60 days)',
      verdict: 'Helpful for isolated stream dynamics, but requires swallowing large pills daily and misses holistic hormonal and nighttime sleep support.'
    }
  };

  const neurosergeComparisons: Record<string, ComparisonBaseline> = {
    caffeine_stack: {
      name: 'High-Caffeine Smart Drug / Energy Nootropic',
      type: 'Stimulant-Driven Focus Capsule',
      priceRange: '$40 – $70 per bottle',
      costPerDay: '$1.33 – $2.33',
      activeApproach: 'Caffeine anhydrous (150–250mg) + synthetic theacrine or taurine',
      metabolicAction: 'Blocks adenosine receptors for short-term alertness, but causes adrenaline spikes and afternoon fatigue crashes',
      antioxidantSupport: 'Zero neuro-immune microglial support; does not supply Phosphatidylserine or Huperzine A',
      sideEffectRisk: 'High risk of tachycardia, nervous jitters, nocturnal insomnia, and tolerance',
      guarantee: 'Usually 30 days or no refund on opened bottles',
      verdict: 'Masks mental exhaustion with central nervous stimulation instead of nourishing neuronal membrane fluidity and synaptic acetylcholine.'
    },
    single_bacopa: {
      name: 'Generic Single-Herb Bacopa or Ginkgo Capsule',
      type: 'Mono-Herb Botanical Capsule',
      priceRange: '$18 – $30 per bottle',
      costPerDay: '$0.60 – $1.00',
      activeApproach: 'Unstandardized ground whole-plant leaf powder',
      metabolicAction: 'Provides mild antioxidant support, but lacks acetylcholinesterase inhibition and cellular phospholipids',
      antioxidantSupport: 'Modest localized herbal polyphenol activity',
      sideEffectRisk: 'Low (mild gastrointestinal upset if taken without food)',
      guarantee: 'Standard retail 30-day return policy',
      verdict: 'Inexpensive entry point, but missing the multi-pathway synergy of 7 targeted compounds (Phosphatidylserine, Huperzine A, Bilberry, and GABA).'
    }
  };

  const currentComparisons =
    activeProductKey === 'phytomem'
      ? phytomemComparisons
      : activeProductKey === 'prodentim'
      ? prodentimComparisons
      : activeProductKey === 'audisoothe'
      ? audisootheComparisons
      : activeProductKey === 'prostavive'
      ? prostaviveComparisons
      : neurosergeComparisons;

  const baselineKey =
    selectedBaseline in currentComparisons ? selectedBaseline : Object.keys(currentComparisons)[0];
  const baseline = currentComparisons[baselineKey];

  const baselineLabels: Record<string, string> = {
    caffeine: 'High-Caffeine Nootropic',
    ginkgo: 'Single-Herb Ginkgo',
    mouthwash: 'Antiseptic Alcohol Mouthwash',
    digestive_capsules: 'Swallowed Gut Probiotics',
    ear_drops: 'External Ear Canal Drops',
    ginkgo_zinc: 'Generic Ginkgo & Zinc Pills',
    saw_palmetto: 'Saw Palmetto Only Capsule',
    beta_sitosterol: 'Standard Beta-Sitosterol',
    caffeine_stack: 'High-Caffeine Smart Drug',
    single_bacopa: 'Single-Herb Bacopa'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#0F6E4A] font-semibold">
          <Scale className="w-4 h-4" />
          <span>Interactive Head-to-Head Specification Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
          Formulation Comparison: {currentProduct.name} vs. Alternatives
        </h1>
        <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-[68ch]">
          Side-by-side clinical evidence grading, active serving dosages, cost-per-day math, and physiological mechanisms to help US consumers compare formulas objectively.
        </p>

        {/* Product Matrix Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E2E8F0]">
          <span className="text-xs text-[#64748B] font-semibold uppercase tracking-wider mr-1">
            Select Formula:
          </span>
          {(
            [
              { key: 'phytomem', label: '1. PhytoMemone (Brain)', defaultBase: 'caffeine' },
              { key: 'prodentim', label: '2. ProDentim (Dental)', defaultBase: 'mouthwash' },
              { key: 'audisoothe', label: '3. AudiSoothe (Hearing)', defaultBase: 'ear_drops' },
              { key: 'prostavive', label: '4. ProstaVive (Prostate)', defaultBase: 'saw_palmetto' },
              { key: 'neuroserge', label: '5. Neuro Serge (Memory)', defaultBase: 'caffeine_stack' }
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setActiveProductKey(item.key);
                setSelectedBaseline(item.defaultBase);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                activeProductKey === item.key
                  ? 'bg-[#0F6E4A] text-white'
                  : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] hover:bg-[#F3F5F4]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Baseline Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <div>
          <span className="text-xs uppercase text-[#0F6E4A] font-semibold block">
            Compare Against
          </span>
          <span className="text-sm font-semibold text-[#0F172A]">
            Select a common market alternative to view key differences
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(currentComparisons).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedBaseline(key)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                baselineKey === key
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#334155] hover:bg-[#F3F5F4]'
              }`}
            >
              {baselineLabels[key] || key}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-x-auto shadow-xs">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase tracking-wider">
              <th className="p-4 text-[#64748B] font-semibold w-1/4">Evaluation Metric</th>
              <th className="p-4 text-[#0F6E4A] bg-[#F0FDF4]/60 w-3/8 border-l border-[#E2E8F0] font-bold">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#0F6E4A] shrink-0" />
                  <span>{currentProduct.name}</span>
                </div>
              </th>
              <th className="p-4 text-[#475569] w-3/8 border-l border-[#E2E8F0] font-semibold">
                {baseline.name}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Functional Approach</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 font-medium text-[#0F172A]">
                {currentMatrixInfo.approach}
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569]">{baseline.type}</td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Active Formulation</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 font-medium">
                {currentMatrixInfo.activeFormulation}
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569]">
                {baseline.activeApproach}
              </td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Biological Action</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 text-[#0F6E4A] font-medium">
                {currentMatrixInfo.biologicalAction}
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569]">
                {baseline.metabolicAction}
              </td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Cost per Day</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 font-bold text-[#0F172A] tabular-nums">
                {currentMatrixInfo.dailyCost}
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569] tabular-nums">
                {baseline.costPerDay}
              </td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Side Effect Profile</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 text-[#0F6E4A]">
                100% caffeine-free &amp; non-stimulant; formulated for steady daily tolerance.
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#B45309]">
                {baseline.sideEffectRisk}
              </td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Refund Guarantee</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 font-semibold text-[#0F6E4A] tabular-nums">
                {currentProduct.guaranteeDays}-Day Unconditional Money-Back Guarantee
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569]">{baseline.guarantee}</td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Bottom Line Verdict</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25 text-[#0F172A] font-medium leading-relaxed">
                {currentMatrixInfo.verdict}
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#475569] leading-relaxed">
                {baseline.verdict}
              </td>
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#0F172A]">Direct Official Store</td>
              <td className="p-4 border-l border-[#E2E8F0] bg-[#F0FDF4]/25">
                <a
                  href={affiliateLink}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="py-2.5 px-5 text-xs font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] inline-flex items-center gap-1.5"
                >
                  <span>Check Official Availability</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </td>
              <td className="p-4 border-l border-[#E2E8F0] text-[#64748B]">
                Standard Drugstore / Third-Party Resellers
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Review Link Callout */}
      <div className="p-6 rounded-xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-serif font-bold text-[#0F172A]">
            Want to read the full clinical audit for {currentProduct.name}?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569]">
            Review detailed human trial data, dosage benchmarks, and our complete scorecard.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenComplianceAudit(currentProduct)}
            className="py-2.5 px-4 text-xs font-semibold text-[#475569] bg-[#F8FAFC] hover:bg-[#F3F5F4] border border-[#E2E8F0] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#0F6E4A]" />
            <span>Regulatory Check</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(`/review/${currentProduct.slug}`)}
            className="py-2.5 px-5 text-xs font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] cursor-pointer"
          >
            Read Full Review →
          </button>
        </div>
      </div>

      <MedicalDisclaimerBox />
      <AffiliateDisclosureBanner />
    </div>
  );
};
