const CATEGORY = {
  medicinal: "Medicinal Plants",
  food: "Culinary and Food Plants",
  traditional: "Traditional Herbal Medicine",
  roots: "Roots and Rhizomes",
  bark: "Medicinal Barks",
  flowers: "Flowers and Leaves",
  seeds: "Seeds and Fruits",
  fungi: "Mushrooms and Fungi",
  resins: "Medicinal Resins",
  adaptogens: "Adaptogenic Plants",
  aromatic: "Aromatic Plants",
  psychoactive: "Psychoactive and Ethnobotanical Plants",
  rare: "Rare and Uncommon Botanicals",
  toxic: "Toxic and Poisonous Plants",
  endangered: "Endangered and Protected Plants"
};

const categoryValues = Object.values(CATEGORY);
const unreviewed =
  "Not independently assessed for this entry. Consult the linked scientific sources; absence of information is not evidence of safety or efficacy.";

const photographs = [
  "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1000&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1000&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&auto=format&fit=crop&q=80"
];

let nextPhotograph = 0;

function createHerb(
  id,
  name,
  scientificName,
  family,
  nativeRegion,
  partsUsed,
  categories,
  options = {}
) {
  const query = encodeURIComponent(`"${scientificName}"`);

  return {
    id,
    name,
    commonName: name,
    scientificName,
    family,
    nativeRegion,
    plantClassification: categories,
    category: categories[0],
    partsUsed,
    botanicalDescription: unreviewed,
    traditionalUses: unreviewed,
    chemicalConstituents: unreviewed,
    scientificResearch: unreviewed,
    humanClinicalEvidence:
      "No clinical benefit is claimed here. The linked literature search is a starting point, not an evidence assessment.",
    evidenceLevel: "Evidence not assessed",
    traditionalPreparation: unreviewed,
    cultivation: unreviewed,
    safetyConcerns: unreviewed,
    medicationInteractions: unreviewed,
    toxicityInformation: unreviewed,
    conservationStatus: "Not assessed. Check current regional protections and the linked IUCN search.",
    relatedIds: [],
    image: photographs[nextPhotograph++ % photographs.length],
    imageNote: "Illustrative botanical photograph; not a verified image of this species.",
    references: [
      {
        label: "Kew Plants of the World Online",
        url: `https://powo.science.kew.org/results?q=${encodeURIComponent(scientificName)}`
      },
      {
        label: "PubMed research search",
        url: `https://pubmed.ncbi.nlm.nih.gov/?term=${query}`
      },
      {
        label: "IUCN Red List search",
        url: `https://www.iucnredlist.org/search?query=${encodeURIComponent(scientificName)}&searchType=species`
      }
    ],
    ...options
  };
}

export const herbCategories = categoryValues;

export const herbs = [
  createHerb("cats-claw", "Cat's Claw", "Uncaria tomentosa", "Rubiaceae", "Tropical South America, including the Amazon basin", ["Bark", "Root"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots], {
    chemicalConstituents: "Oxindole alkaloids and polyphenols are reported; composition varies by plant material.",
    traditionalUses: "Documented in Indigenous and local healing traditions in parts of the Amazon. This summary does not attribute a specific therapeutic effect.",
    scientificResearch: "Laboratory and limited human research has examined several preparations; results do not establish clinical efficacy.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "May be unsuitable with some immune, blood-pressure, or clotting conditions. Pregnancy safety is not established.",
    medicationInteractions: "Potential interactions with immunosuppressants, anticoagulant or antiplatelet drugs, and blood-pressure medicines have been raised; consult a clinician.",
    relatedIds: ["pau-d-arco", "graviola"]
  }),
  createHerb("pau-d-arco", "Pau d'Arco", "Handroanthus impetiginosus", "Bignoniaceae", "Central and South America", ["Inner bark"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.bark], {
    chemicalConstituents: "Naphthoquinones, including lapachol, have been identified in research on the species.",
    traditionalUses: "Bark use is documented in South American traditional practices; historical use is not proof of benefit.",
    scientificResearch: "Much of the research concerns isolated compounds or laboratory studies; reliable clinical evidence is lacking.",
    evidenceLevel: "Preliminary laboratory research",
    safetyConcerns: "Concentrated products may cause adverse effects; safety in pregnancy is not established.",
    medicationInteractions: "Possible increased bleeding risk has been raised; interaction evidence is limited.",
    toxicityInformation: "Lapachol-containing preparations can be toxic at high exposures. Do not use this profile as preparation guidance.",
    relatedIds: ["cats-claw", "boswellia"]
  }),
  createHerb("andrographis", "Andrographis", "Andrographis paniculata", "Acanthaceae", "South Asia and Southeast Asia", ["Leaves", "Aerial parts"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    chemicalConstituents: "Andrographolides and other diterpenoids; composition depends on the plant part and extract.",
    traditionalUses: "Used in Ayurvedic and other South and Southeast Asian herbal traditions.",
    scientificResearch: "Human studies of particular extracts exist, but study quality and findings vary; conclusions are formulation-specific.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Can cause digestive upset or allergic reactions. Pregnancy safety is not established.",
    medicationInteractions: "Potential interactions with anticoagulant, blood-pressure, and immune-modulating medicines have been reported; verify with a clinician.",
    relatedIds: ["bacopa", "ashwagandha"]
  }),
  createHerb("bacopa", "Bacopa", "Bacopa monnieri", "Plantaginaceae", "Wetlands in tropical and subtropical regions of Asia and beyond", ["Aerial parts"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    chemicalConstituents: "Bacosides and other saponins are characteristic constituents described in phytochemical research.",
    traditionalUses: "Known as Brahmi and used in Ayurvedic traditions; the name Brahmi is also applied to other plants.",
    scientificResearch: "Small human studies have examined cognition using specific extracts; results cannot be generalized to all products.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Reported adverse effects include gastrointestinal discomfort and fatigue; product and dose affect exposure.",
    medicationInteractions: "Possible interactions with medicines affecting cholinergic or thyroid pathways have been discussed; clinical relevance is uncertain.",
    relatedIds: ["gotu-kola", "ashwagandha"]
  }),
  createHerb("gotu-kola", "Gotu Kola", "Centella asiatica", "Apiaceae", "Tropical and subtropical Asia; now widely naturalized", ["Leaves", "Aerial parts"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.food, CATEGORY.flowers], {
    chemicalConstituents: "Triterpenoid saponins including asiaticoside and madecassoside are reported.",
    traditionalUses: "Used in several South and Southeast Asian food and traditional medicine contexts.",
    scientificResearch: "Research includes laboratory and small clinical studies; findings depend on extract and intended use.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Rare liver injury reports exist for some products. Identity, contamination, and duration of use matter.",
    medicationInteractions: "Interaction data are incomplete; review use with a healthcare professional, especially with medicines affecting the liver.",
    relatedIds: ["bacopa", "shatavari"]
  }),
  createHerb("schisandra", "Schisandra", "Schisandra chinensis", "Schisandraceae", "Northeastern China, Korea, and the Russian Far East", ["Berries"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.seeds], {
    chemicalConstituents: "Lignans, including schisandrins, are reported in the berries.",
    traditionalUses: "The fruit has a history of use in traditional Chinese medicine.",
    scientificResearch: "Pharmacology and clinical studies exist, but evidence is preparation-specific and does not establish broad health claims.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "May cause heartburn or digestive effects; safety in pregnancy is not established.",
    medicationInteractions: "Can affect drug-metabolizing enzymes and transporters; interactions with prescription medicines are possible.",
    relatedIds: ["eleuthero", "ginseng"]
  }),
  createHerb("moringa", "Moringa", "Moringa oleifera", "Moringaceae", "Indian subcontinent; cultivated throughout the tropics", ["Leaves", "Seeds", "Pods"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.seeds, CATEGORY.flowers], {
    chemicalConstituents: "Leaves and other parts contain varied nutrients and phytochemicals, including glucosinolates and polyphenols.",
    traditionalUses: "Leaves, pods, and seeds are used as food in several regions; traditional medicinal uses vary.",
    traditionalPreparation: "Leaves and pods are commonly cooked as food. This is not guidance for concentrated extracts.",
    scientificResearch: "Human research is developing and does not establish that moringa treats disease.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Food use differs from concentrated supplements. Root and bark products raise additional safety concerns.",
    medicationInteractions: "Potential interactions with medicines, including those affecting blood pressure or blood sugar, have not been fully characterized.",
    toxicityInformation: "Do not infer that all parts are edible; avoid root and bark products without qualified safety guidance.",
    relatedIds: ["amla", "baobab"]
  }),
  createHerb("nettle", "Stinging Nettle", "Urtica dioica", "Urticaceae", "Temperate Europe and Asia; naturalized widely", ["Leaves", "Roots"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    chemicalConstituents: "Flavonoids, phenolic acids, and other constituents are reported; composition varies by plant part.",
    traditionalUses: "Used as a food plant and in European herbal traditions.",
    traditionalPreparation: "Leaves are cooked as food or used in traditional infusions; fresh plants have stinging hairs.",
    scientificResearch: "Different plant parts have been studied for different purposes; evidence cannot be transferred between preparations.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Fresh leaves can sting. Handling and preparation affect exposure.",
    medicationInteractions: "Potential interactions with medicines affecting blood pressure, glucose, or fluid balance are possible.",
    relatedIds: ["yerba-santa", "oregon-grape"]
  }),
  createHerb("skullcap", "American Skullcap", "Scutellaria lateriflora", "Lamiaceae", "Eastern North America", ["Aerial parts"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    chemicalConstituents: "Flavonoids, including baicalin-related compounds, have been reported; constituents vary by species.",
    traditionalUses: "Historically used in North American herbal traditions.",
    scientificResearch: "Clinical evidence is limited. Substitution with other Scutellaria species and adulteration complicate interpretation.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Product identity and purity are important; contamination and misidentification have been reported.",
    medicationInteractions: "Reliable interaction data are limited; avoid combining with sedating substances without professional advice.",
    relatedIds: ["valerian", "kanna"]
  }),
  createHerb("goldenseal", "Goldenseal", "Hydrastis canadensis", "Ranunculaceae", "Eastern North America", ["Rhizome", "Roots"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots, CATEGORY.endangered], {
    chemicalConstituents: "Isoquinoline alkaloids including berberine and hydrastine.",
    traditionalUses: "Used historically in Indigenous and North American herbal traditions; attribution should be made with cultural context.",
    scientificResearch: "Research on berberine does not establish efficacy of goldenseal products. Clinical evidence for the whole plant is limited.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Can interact with medicines; not appropriate during pregnancy or breastfeeding without medical advice.",
    medicationInteractions: "Goldenseal can alter the activity of drug-metabolizing enzymes and may affect prescription drug levels.",
    conservationStatus: "Wild populations face harvesting pressure. Check current local protection rules and the IUCN search before sourcing.",
    relatedIds: ["oregon-grape", "uva-ursi"]
  }),
  createHerb("boswellia", "Indian Frankincense", "Boswellia serrata", "Burseraceae", "India", ["Resin"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.resins], {
    chemicalConstituents: "Boswellic acids are characteristic resin constituents.",
    traditionalUses: "Resin is used in Ayurvedic traditions and as incense.",
    scientificResearch: "Clinical trials have examined standardized extracts for specific conditions; findings vary and are product-specific.",
    evidenceLevel: "Promising human research",
    safetyConcerns: "May cause digestive effects or allergic reactions; supplement quality varies.",
    medicationInteractions: "Potential interactions have been reported; reliable interaction data for many products are lacking.",
    relatedIds: ["pau-d-arco", "turmeric"]
  }),
  createHerb("kanna", "Kanna", "Sceletium tortuosum", "Aizoaceae", "South Africa", ["Aerial parts"], [CATEGORY.traditional, CATEGORY.psychoactive, CATEGORY.rare], {
    chemicalConstituents: "Mesembrine-type alkaloids have been reported.",
    traditionalUses: "Historical use is associated with Khoikhoi and San communities in southern Africa; avoid treating this as a modern-use instruction.",
    scientificResearch: "Early research has examined alkaloids and mood-related pathways; robust clinical evidence is lacking.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Potential serious interactions with serotonergic medicines and other psychoactive substances.",
    medicationInteractions: "Do not combine with antidepressants or other serotonergic medicines without explicit medical guidance.",
    toxicityInformation: "This profile is educational only and intentionally provides no dosing or psychoactive-use instructions.",
    conservationStatus: "Check current local and international trade protections and sustainable sourcing information.",
    relatedIds: ["catuaba", "ashwagandha"]
  }),
  createHerb("cistanche", "Cistanche", "Cistanche deserticola", "Orobanchaceae", "Arid regions of northern China and Mongolia", ["Stems"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots, CATEGORY.rare], {
    chemicalConstituents: "Phenylethanoid glycosides, including echinacoside and acteoside, are reported.",
    traditionalUses: "Used in traditional Chinese medicine.",
    scientificResearch: "Much of the research is preclinical; dependable clinical conclusions are not established.",
    evidenceLevel: "Preliminary laboratory research",
    safetyConcerns: "Human safety data and interaction information remain incomplete.",
    conservationStatus: "Wild collection and trade may affect populations; check current regional protections and sourcing.",
    relatedIds: ["jatamansi", "astragalus"]
  }),
  createHerb("devils-claw", "Devil's Claw", "Harpagophytum procumbens", "Pedaliaceae", "Southern Africa", ["Secondary tubers"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots], {
    chemicalConstituents: "Iridoid glycosides, including harpagoside.",
    traditionalUses: "Used in Southern African traditional medicine.",
    scientificResearch: "Human trials have investigated selected extracts for back and joint discomfort; findings are not interchangeable across products.",
    evidenceLevel: "Promising human research",
    safetyConcerns: "May aggravate some stomach or gallbladder conditions; adverse digestive effects are reported.",
    medicationInteractions: "Potential interaction with anticoagulants and other medicines; consult a clinician before use.",
    relatedIds: ["ashwagandha", "cistanche"]
  }),
  createHerb("amla", "Amla", "Phyllanthus emblica", "Phyllanthaceae", "South and Southeast Asia", ["Fruit"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.seeds], {
    chemicalConstituents: "Hydrolysable tannins and other polyphenols are reported; nutrient content depends on preparation.",
    traditionalUses: "Consumed as food and used in Ayurvedic traditions.",
    traditionalPreparation: "The fruit is eaten fresh or dried and used in food preparations.",
    scientificResearch: "Studies of extracts and isolated constituents do not establish disease-treatment claims for fruit or supplements.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Food use is distinct from concentrated supplements; safety data for some products are limited.",
    medicationInteractions: "Possible effects on glucose or clotting warrant review when taking related medicines.",
    relatedIds: ["moringa", "baobab"]
  }),
  createHerb("ashwagandha", "Ashwagandha", "Withania somnifera", "Solanaceae", "Parts of Africa, the Middle East, and South Asia", ["Roots", "Leaves"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots], {
    botanicalDescription: "An evergreen shrub with simple leaves and small greenish flowers; plant parts used in products vary.",
    traditionalUses: "Used for centuries in Ayurvedic medicine; historical use is not proof of clinical benefit.",
    chemicalConstituents: "Withanolides are among its studied constituents.",
    scientificResearch: "NCCIH reports that some preparations may help stress and insomnia, but study sizes and preparations vary; evidence for many other uses is insufficient.",
    humanClinicalEvidence: "Some limited human research supports possible effects on stress and insomnia; it is not an established treatment. Benefits cannot be generalized to all products.",
    evidenceLevel: "Promising human research",
    traditionalPreparation: "Traditional preparations include root-based products; no dosing or treatment instructions are provided here.",
    safetyConcerns: "May cause drowsiness or digestive effects; rare liver injury has been reported. Avoid during pregnancy and breastfeeding. NCCIH advises caution with thyroid or autoimmune disorders and before surgery.",
    medicationInteractions: "May interact with medicines for diabetes, blood pressure, thyroid conditions, seizures, immune suppression, and sedation.",
    toxicityInformation: "Long-term safety is not established; concentrated supplements differ from traditional preparations.",
    references: [
      { label: "NCCIH: Ashwagandha", url: "https://www.nccih.nih.gov/health/ashwagandha" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Withania%20somnifera" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Withania+somnifera%22" }
    ],
    relatedIds: ["eleuthero", "shatavari", "guduchi"]
  }),
  createHerb("astragalus", "Astragalus", "Astragalus mongholicus", "Fabaceae", "Mongolia and northern China", ["Roots"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots], {
    chemicalConstituents: "Polysaccharides, saponins, and flavonoids have been reported.",
    traditionalUses: "The root is used in traditional Chinese medicine under the name huang qi.",
    scientificResearch: "Clinical and preclinical research exists, often involving combinations; evidence for individual products remains uncertain.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Safety depends on preparation and health context; evidence is limited for pregnancy and long-term use.",
    medicationInteractions: "May be unsuitable with immunosuppressant medicines; interaction evidence is incomplete.",
    relatedIds: ["guduchi", "eleuthero"]
  }),
  createHerb("eleuthero", "Eleuthero", "Eleutherococcus senticosus", "Araliaceae", "Northeastern Asia, including the Russian Far East, China, Korea, and Japan", ["Roots", "Rhizomes"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots], {
    chemicalConstituents: "Eleutherosides are used as chemical markers; products vary in composition.",
    traditionalUses: "Used in East Asian and Russian herbal traditions; it is not a true Panax ginseng.",
    scientificResearch: "Human studies are limited and use varied products; broad adaptogen claims are not established.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "May cause sleep or blood-pressure-related effects in some people; robust long-term safety data are limited.",
    medicationInteractions: "Potential interactions with anticoagulants, sedatives, and medicines affecting blood pressure require professional review.",
    relatedIds: ["ginseng", "schisandra"]
  }),
  createHerb("shatavari", "Shatavari", "Asparagus racemosus", "Asparagaceae", "Tropical Africa and South Asia", ["Roots"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots], {
    chemicalConstituents: "Steroidal saponins, including shatavarins, are reported.",
    traditionalUses: "Root use is documented in Ayurvedic traditions.",
    scientificResearch: "Human evidence is limited; traditional use and laboratory studies do not establish clinical efficacy.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Safety information for concentrated products and during pregnancy is insufficient.",
    medicationInteractions: "Potential effects related to hormone-sensitive conditions or medicines have not been adequately assessed.",
    relatedIds: ["ashwagandha", "guduchi"]
  }),
  createHerb("guduchi", "Guduchi", "Tinospora cordifolia", "Menispermaceae", "Indian subcontinent", ["Stems"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens], {
    chemicalConstituents: "Diterpenoid compounds, alkaloids, and polysaccharides are reported.",
    traditionalUses: "Used in Ayurvedic traditions; specific practices vary by region and preparation.",
    scientificResearch: "Research is mixed and product-specific. Reports of liver injury associated with Tinospora products warrant caution.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Liver injury has been reported in association with Tinospora cordifolia products; avoid treating traditional use as proof of safety.",
    medicationInteractions: "Potential immune-related interactions are possible; avoid unsupervised use with immunosuppressant medicines.",
    toxicityInformation: "Liver injury reports exist; causality and product composition vary, so seek professional advice.",
    relatedIds: ["ashwagandha", "astragalus"]
  }),
  createHerb("oregon-grape", "Oregon Grape", "Berberis aquifolium", "Berberidaceae", "Western North America", ["Roots", "Rhizomes", "Bark"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots, CATEGORY.bark], {
    chemicalConstituents: "Berberine and related isoquinoline alkaloids are reported.",
    traditionalUses: "Root and bark use is documented in North American herbal traditions.",
    scientificResearch: "Research on isolated berberine should not be treated as evidence for whole-plant products.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Berberine-containing preparations are not suitable for everyone; avoid use in pregnancy and infancy without medical guidance.",
    medicationInteractions: "Berberine can interact with prescription medicines and alter drug metabolism.",
    references: [
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Berberis%20aquifolium" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Berberis+aquifolium%22" },
      { label: "IUCN Red List search", url: "https://www.iucnredlist.org/search?query=Berberis%20aquifolium&searchType=species" }
    ],
    relatedIds: ["goldenseal", "uva-ursi"]
  }),
  createHerb("uva-ursi", "Uva Ursi (Bearberry)", "Arctostaphylos uva-ursi", "Ericaceae", "Circumboreal regions of the Northern Hemisphere", ["Leaves"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    chemicalConstituents: "Arbutin and tannins are reported in the leaves.",
    traditionalUses: "Leaf preparations have a history in European herbal traditions.",
    scientificResearch: "Evidence is limited and safety concerns constrain use; it is not an established treatment for urinary infection.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Arbutin is metabolized to hydroquinone; unsupervised or prolonged use can be harmful.",
    medicationInteractions: "Potential interactions and contraindications should be reviewed with a clinician; avoid in pregnancy and kidney disorders.",
    toxicityInformation: "High or prolonged exposure may cause toxicity. No preparation or dosing instructions are offered.",
    relatedIds: ["oregon-grape", "nettle"]
  }),
  createHerb("graviola", "Graviola (Soursop)", "Annona muricata", "Annonaceae", "Tropical Americas and the Caribbean", ["Fruit", "Leaves", "Seeds"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.seeds, CATEGORY.psychoactive], {
    chemicalConstituents: "Acetogenins and alkaloids have been reported; seeds and other parts differ in composition.",
    traditionalUses: "Fruit is eaten in tropical regions; medicinal uses are reported in traditional contexts.",
    scientificResearch: "Much research is laboratory-based. It does not show that graviola treats cancer or other diseases.",
    evidenceLevel: "Preliminary laboratory research",
    safetyConcerns: "Long-term or concentrated exposure has raised neurological safety concerns; seeds should not be eaten.",
    medicationInteractions: "Potential interactions with blood-pressure or glucose-lowering medicines have not been fully characterized.",
    toxicityInformation: "Some plant parts contain compounds with neurotoxic potential; avoid concentrated products and seed ingestion.",
    relatedIds: ["cats-claw", "kanna"]
  }),
  createHerb("muira-puama", "Muira Puama", "Ptychopetalum olacoides", "Olacaceae", "Amazonian Brazil", ["Bark", "Roots"], [CATEGORY.traditional, CATEGORY.roots, CATEGORY.rare], {
    traditionalUses: "Reported in Brazilian traditional practices; common-name usage in commerce can refer to more than one species.",
    scientificResearch: "Clinical evidence is insufficient to substantiate common commercial health claims.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Human safety data for concentrated extracts are limited.",
    medicationInteractions: "Interactions have not been adequately studied.",
    toxicityInformation: "Species identity and product composition can vary; no use instructions are provided.",
    relatedIds: ["catuaba", "suma-root"]
  }),
  createHerb("suma-root", "Suma Root", "Hebanthe eriantha", "Amaranthaceae", "Tropical South America", ["Roots"], [CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots, CATEGORY.rare], {
    traditionalUses: "The common name suma is used for roots sold in South American herbal commerce; historical and cultural claims vary.",
    chemicalConstituents: "Ecdysteroids and saponins have been investigated; marketed material may have uncertain identity.",
    scientificResearch: "Human evidence is insufficient; popular adaptogen claims are not established.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Safety and identity of commercial products are not well characterized.",
    medicationInteractions: "Interactions have not been adequately studied.",
    relatedIds: ["muira-puama", "ashwagandha"]
  }),
  createHerb("catuaba", "Catuaba", "Trichilia catigua", "Meliaceae", "Brazil", ["Bark"], [CATEGORY.traditional, CATEGORY.aromatic, CATEGORY.rare], {
    traditionalUses: "Catuaba is a Brazilian common name applied to multiple plants; this record refers specifically to Trichilia catigua.",
    scientificResearch: "Evidence for human clinical effects is insufficient; findings for other plants sold as catuaba do not apply automatically.",
    evidenceLevel: "Evidence not assessed",
    safetyConcerns: "Identity of products sold under this common name may be uncertain.",
    medicationInteractions: "Interactions have not been adequately studied.",
    toxicityInformation: "Do not assume products labeled catuaba contain this species.",
    relatedIds: ["muira-puama", "kanna"]
  }),
  createHerb("jatamansi", "Jatamansi", "Nardostachys jatamansi", "Caprifoliaceae", "Himalayan region", ["Rhizomes", "Roots"], [CATEGORY.traditional, CATEGORY.roots, CATEGORY.rare, CATEGORY.endangered], {
    botanicalDescription: "A high-altitude Himalayan perennial in the honeysuckle family; taxonomy and synonyms differ among references.",
    traditionalUses: "Rhizome use is recorded in South Asian traditional medicine systems.",
    chemicalConstituents: "Volatile oils and sesquiterpenes are reported in rhizome analyses.",
    scientificResearch: "Available research is largely preliminary; clinical benefit is not established.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Safety data for concentrated products are limited.",
    medicationInteractions: "Interactions have not been adequately studied.",
    conservationStatus: "Wild harvesting pressure has been reported for this Himalayan plant; check current conservation and trade rules.",
    relatedIds: ["spikenard", "cistanche"]
  }),
  createHerb("spikenard", "American Spikenard", "Aralia racemosa", "Araliaceae", "Eastern North America", ["Roots", "Rhizomes"], [CATEGORY.traditional, CATEGORY.roots, CATEGORY.aromatic], {
    traditionalUses: "Root use is documented in some North American herbal traditions; common names for spikenard also refer to unrelated species.",
    scientificResearch: "Species-specific clinical evidence is sparse.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Do not confuse this species with Himalayan spikenard (Nardostachys jatamansi).",
    medicationInteractions: "Interactions have not been adequately studied.",
    relatedIds: ["jatamansi", "valerian"]
  }),
  createHerb("baobab", "African Baobab", "Adansonia digitata", "Malvaceae", "Sub-Saharan Africa", ["Fruit", "Leaves", "Seeds"], [CATEGORY.food, CATEGORY.traditional, CATEGORY.seeds], {
    chemicalConstituents: "The fruit pulp contains dietary fiber and nutrients; composition varies by growing region and processing.",
    traditionalUses: "Fruit, leaves, and seeds have food uses across parts of Africa; uses differ among communities.",
    traditionalPreparation: "Fruit pulp is used in foods and drinks; preparation is culinary and region-specific.",
    scientificResearch: "Human research is limited; nutritional composition does not establish therapeutic effects.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Food allergies and product quality should be considered; supplement safety data are limited.",
    medicationInteractions: "Potential effects of concentrated products on medicines have not been adequately studied.",
    conservationStatus: "Some baobab populations face local pressures; status varies by species and region.",
    relatedIds: ["moringa", "amla"]
  }),
  createHerb("yerba-santa", "Yerba Santa", "Eriodictyon californicum", "Boraginaceae", "California and neighboring parts of the western United States", ["Leaves"], [CATEGORY.traditional, CATEGORY.aromatic, CATEGORY.flowers], {
    traditionalUses: "Leaves have documented Indigenous and regional uses in California; cultural practices are diverse and should be represented with care.",
    chemicalConstituents: "Flavonoids and resinous compounds have been described.",
    scientificResearch: "Clinical evidence is limited; traditional use is not proof of effectiveness.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Reliable safety data for internal use are limited.",
    medicationInteractions: "Interactions have not been adequately studied.",
    conservationStatus: "Check local collection guidance and avoid unsustainable wild harvest.",
    relatedIds: ["nettle", "peppermint"]
  }),
  createHerb("lions-mane", "Lion's Mane", "Hericium erinaceus", "Hericiaceae", "Temperate forests of Europe, Asia, and North America", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.food, CATEGORY.medicinal, CATEGORY.rare], {
    botanicalDescription: "A distinctive white, toothed wood-decaying mushroom; identification should be confirmed by an expert.",
    chemicalConstituents: "Hericenones and erinacines are studied in different parts of the fungus.",
    traditionalUses: "Used as food in parts of East Asia; medicinal-use claims vary by tradition.",
    traditionalPreparation: "Fruiting bodies are cooked as food in some cuisines; this does not establish the safety of extracts.",
    scientificResearch: "Early human and preclinical studies exist, but evidence is insufficient to establish treatment effects.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Allergic reactions and gastrointestinal effects are possible; supplement identity and purity vary.",
    medicationInteractions: "Interactions are not well characterized.",
    toxicityInformation: "Wild mushroom identification errors can be dangerous; do not eat a mushroom based on this page.",
    relatedIds: ["reishi", "turkey-tail", "shiitake"]
  }),
  createHerb("reishi", "Reishi (Lingzhi)", "Ganoderma lingzhi", "Ganodermataceae", "East Asia; cultivated more widely", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.rare], {
    botanicalDescription: "A bracket fungus commonly cultivated on wood; the common name reishi is also applied to other Ganoderma species.",
    chemicalConstituents: "Triterpenes and polysaccharides are studied; composition varies with species and processing.",
    traditionalUses: "Lingzhi has a long history in Chinese materia medica.",
    scientificResearch: "Clinical studies are limited and product-specific; it is not an established cancer treatment.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Digestive effects and rare liver injury reports have been associated with some products.",
    medicationInteractions: "Potential bleeding and drug-metabolism interactions should be reviewed with a clinician.",
    toxicityInformation: "Do not use reishi products as a substitute for medical care.",
    relatedIds: ["lions-mane", "turkey-tail", "chaga"]
  }),
  createHerb("turkey-tail", "Turkey Tail", "Trametes versicolor", "Polyporaceae", "Temperate forests worldwide", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.medicinal, CATEGORY.rare], {
    botanicalDescription: "A thin, multicolored bracket fungus found on dead hardwood; appearance alone is not sufficient for identification.",
    chemicalConstituents: "Protein-bound polysaccharides, including PSK and PSP, have been studied in specific preparations.",
    scientificResearch: "Some preparations have been studied as adjuncts in clinical contexts; evidence for supplements is not interchangeable with regulated medical products.",
    evidenceLevel: "Promising human research",
    humanClinicalEvidence: "Research on specific standardized products in particular settings does not establish benefit from over-the-counter turkey-tail supplements.",
    safetyConcerns: "Supplement quality and interactions with immune-modifying treatment require professional review.",
    medicationInteractions: "Consult an oncology or medical team before use alongside cancer treatment or immunomodulating medicines.",
    toxicityInformation: "Do not substitute mushroom products for prescribed cancer care.",
    relatedIds: ["reishi", "lions-mane", "shiitake"]
  }),
  createHerb("chaga", "Chaga", "Inonotus obliquus", "Hymenochaetaceae", "Boreal and other cool northern forests", ["Sterile conk"], [CATEGORY.fungi, CATEGORY.traditional, CATEGORY.rare], {
    botanicalDescription: "A dark, irregular fungal growth associated mainly with birch trees; identification should be expert-confirmed.",
    chemicalConstituents: "Melanins, polyphenols, and oxalates have been reported; amounts vary substantially.",
    scientificResearch: "Research is largely preclinical; there is no reliable evidence that chaga treats cancer or other diseases.",
    evidenceLevel: "Preliminary laboratory research",
    safetyConcerns: "High oxalate exposure from some products has been associated with kidney injury.",
    medicationInteractions: "Potential interactions with anticoagulants, diabetes medicines, and immune-modifying drugs are possible but not well studied.",
    toxicityInformation: "Kidney injury has been reported with high or prolonged intake of some chaga products.",
    conservationStatus: "Wild harvest removes a slow-growing fungal structure; sourcing should be considered carefully.",
    relatedIds: ["reishi", "turkey-tail"]
  }),
  createHerb("cordyceps", "Cordyceps", "Ophiocordyceps sinensis", "Ophiocordycipitaceae", "Tibetan Plateau and adjacent Himalayan regions", ["Fungal stroma", "Infected host larva"], [CATEGORY.fungi, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.rare], {
    botanicalDescription: "A parasitic fungus associated with ghost moth larvae; cultivated products are not necessarily the wild species.",
    chemicalConstituents: "Cordycepin and other compounds are reported in Cordyceps-related materials; species and products differ.",
    traditionalUses: "Wild Ophiocordyceps sinensis has a history of use in Tibetan and Chinese traditions.",
    scientificResearch: "Human research is limited and often concerns cultivated products or other species; findings cannot be generalized.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Product substitution, contamination, and uncertain species identity are concerns.",
    medicationInteractions: "Potential interactions with anticoagulant and immune-modifying medicines require review.",
    conservationStatus: "Wild populations are under collection and trade pressure; verify current protections and legal sourcing.",
    relatedIds: ["reishi", "chaga"]
  }),
  createHerb("maitake", "Maitake", "Grifola frondosa", "Grifolaceae", "East Asia, Europe, and eastern North America", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.food, CATEGORY.medicinal], {
    botanicalDescription: "A large edible polypore that grows in clustered rosettes, often near hardwood trees.",
    chemicalConstituents: "Beta-glucans and other polysaccharides are studied in extracts.",
    traditionalPreparation: "Cooked as a food mushroom; concentrated extracts are different from culinary portions.",
    scientificResearch: "Early studies do not establish therapeutic effects; supplement studies are limited.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "May affect blood glucose; supplements can differ from food use.",
    medicationInteractions: "Use caution with diabetes medicines, anticoagulants, and immune-modifying treatment.",
    toxicityInformation: "Wild mushroom identification must be confirmed by a qualified expert.",
    relatedIds: ["shiitake", "turkey-tail", "lions-mane"]
  }),
  createHerb("shiitake", "Shiitake", "Lentinula edodes", "Omphalotaceae", "East Asia; cultivated worldwide", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.food, CATEGORY.medicinal], {
    botanicalDescription: "An edible wood-decaying mushroom cultivated widely on hardwood substrates.",
    chemicalConstituents: "Contains beta-glucans, including lentinan, and other food constituents.",
    traditionalUses: "A culinary mushroom with a long history of cultivation and food use in East Asia.",
    traditionalPreparation: "Commonly cooked as food; raw or undercooked mushrooms can cause skin reactions in some people.",
    scientificResearch: "Research on purified lentinan in medical settings does not establish the effects of eating shiitake or taking supplements.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Shiitake dermatitis can occur, especially after raw or undercooked consumption; allergies are possible.",
    medicationInteractions: "Supplement interactions have not been adequately characterized.",
    relatedIds: ["maitake", "lions-mane", "turkey-tail"]
  }),
  createHerb("tremella", "Tremella (Snow Fungus)", "Tremella fuciformis", "Tremellaceae", "East and Southeast Asia; cultivated worldwide", ["Fruiting body"], [CATEGORY.fungi, CATEGORY.food, CATEGORY.traditional], {
    botanicalDescription: "A gelatinous, white jelly fungus that grows in association with other fungi on wood.",
    chemicalConstituents: "Polysaccharides are studied; composition depends on cultivation and processing.",
    traditionalUses: "Used as a food and in traditional preparations in parts of East Asia.",
    traditionalPreparation: "Commonly cooked in soups and desserts in East Asian cuisines.",
    scientificResearch: "Clinical evidence for health claims is insufficient.",
    evidenceLevel: "Traditional or historical use",
    safetyConcerns: "Food allergy and product quality are possible concerns; supplement safety is not well studied.",
    medicationInteractions: "Interactions have not been adequately studied.",
    toxicityInformation: "Confirm the identity and food-grade quality of cultivated products.",
    relatedIds: ["shiitake", "maitake"]
  }),
  createHerb("ginger", "Ginger", "Zingiber officinale", "Zingiberaceae", "Warm regions of Asia; now cultivated widely", ["Rhizome"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots, CATEGORY.aromatic], {
    botanicalDescription: "A tropical perennial in the ginger family; the culinary spice is its underground rhizome.",
    traditionalUses: "Used as food and in diverse traditional medicine systems.",
    chemicalConstituents: "Gingerols and shogaols are among its studied pungent constituents.",
    scientificResearch: "NCCIH notes human studies on nausea and other outcomes; results vary by condition and product.",
    humanClinicalEvidence: "Some human research suggests possible benefit for nausea associated with pregnancy and menstrual cramps; evidence for other uses is mixed or insufficient.",
    evidenceLevel: "Promising human research",
    traditionalPreparation: "Used fresh, dried, or cooked in food and beverages.",
    safetyConcerns: "Oral use can cause abdominal discomfort, heartburn, diarrhea, or mouth irritation.",
    medicationInteractions: "Discuss use with a clinician when taking medication; potential interactions can depend on dose and product.",
    references: [
      { label: "NCCIH: Ginger", url: "https://www.nccih.nih.gov/health/ginger" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Zingiber%20officinale" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Zingiber+officinale%22" }
    ],
    relatedIds: ["turmeric", "peppermint"]
  }),
  createHerb("turmeric", "Turmeric", "Curcuma longa", "Zingiberaceae", "South Asia; cultivated widely in tropical regions", ["Rhizome"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots, CATEGORY.aromatic], {
    botanicalDescription: "A tropical perennial whose underground rhizome is used as a spice and in traditional preparations.",
    traditionalUses: "Used in culinary, cultural, and traditional medicine contexts in South and Southeast Asia.",
    chemicalConstituents: "Curcuminoids, including curcumin, contribute to the rhizome's color.",
    scientificResearch: "NCCIH reports many studies but says evidence is not sufficient for definitive conclusions about health benefits.",
    humanClinicalEvidence: "Clinical findings for osteoarthritis and other outcomes remain preliminary; enhanced-bioavailability products raise additional safety concerns.",
    evidenceLevel: "Preliminary human research",
    traditionalPreparation: "Rhizome is used as a culinary spice; foods differ substantially from concentrated extracts.",
    safetyConcerns: "Some highly bioavailable curcumin formulations have been linked to liver harm.",
    medicationInteractions: "Interactions can vary by formulation; discuss supplements with a clinician, especially when taking prescription medicines.",
    references: [
      { label: "NCCIH: Turmeric", url: "https://www.nccih.nih.gov/health/turmeric" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Curcuma%20longa" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Curcuma+longa%22" }
    ],
    relatedIds: ["ginger", "ashwagandha"]
  }),
  createHerb("peppermint", "Peppermint", "Mentha × piperita", "Lamiaceae", "Cultivated hybrid first recorded in Europe", ["Leaves", "Aerial parts"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.aromatic, CATEGORY.flowers], {
    botanicalDescription: "An aromatic perennial mint hybrid; leaf and essential-oil products are not interchangeable.",
    chemicalConstituents: "Menthol and menthone are characteristic volatile-oil constituents.",
    traditionalUses: "Used as a culinary herb and in traditional preparations.",
    traditionalPreparation: "Leaves are used in food and infusions; essential oil is more concentrated and has different risks.",
    scientificResearch: "Some studies of enteric-coated peppermint oil concern irritable bowel symptoms; this does not support all peppermint products or uses.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Peppermint oil can cause adverse effects and may worsen reflux; concentrated oil can be harmful if misused.",
    medicationInteractions: "Peppermint oil may affect some medicines; check with a clinician or pharmacist.",
    toxicityInformation: "Keep concentrated essential oils away from children and do not ingest undiluted oils.",
    relatedIds: ["ginger", "chamomile", "yerba-santa"]
  }),
  createHerb("chamomile", "German Chamomile", "Matricaria chamomilla", "Asteraceae", "Europe and western Asia; cultivated widely", ["Flower heads"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.aromatic, CATEGORY.flowers], {
    botanicalDescription: "An annual aromatic daisy-family plant with small flower heads; it is distinct from Roman chamomile.",
    chemicalConstituents: "Volatile oils and flavonoids are reported; constituents vary with preparation.",
    traditionalUses: "Flowers are used in food and traditional herbal infusions in many regions.",
    traditionalPreparation: "Dried flower heads are commonly used in infusions.",
    scientificResearch: "Human studies are limited and do not establish efficacy for most promoted uses.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Allergic reactions are possible, especially for people sensitive to plants in the Asteraceae family.",
    medicationInteractions: "Potential interactions with anticoagulants and sedatives have been reported; evidence is limited.",
    relatedIds: ["peppermint", "valerian"]
  }),
  createHerb("echinacea", "Purple Coneflower", "Echinacea purpurea", "Asteraceae", "Central and eastern North America", ["Roots", "Leaves", "Flowers"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    botanicalDescription: "A perennial daisy-family plant native east of the Rocky Mountains; multiple Echinacea species are sold as echinacea.",
    traditionalUses: "Some Indigenous North American communities used Echinacea species; traditional practices are species- and community-specific.",
    scientificResearch: "NCCIH reports many human studies for respiratory infections; results differ among species and products.",
    humanClinicalEvidence: "Echinacea may slightly reduce the chance of catching a cold, but it is unclear whether it shortens a cold; a clear benefit is not established.",
    evidenceLevel: "Promising human research",
    safetyConcerns: "Allergic reactions can be severe; digestive symptoms are also reported.",
    medicationInteractions: "Potential interactions with immunosuppressant medicines are a concern; consult a clinician.",
    references: [
      { label: "NCCIH: Echinacea", url: "https://www.nccih.nih.gov/health/echinacea" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Echinacea%20purpurea" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Echinacea+purpurea%22" }
    ],
    relatedIds: ["chamomile", "nettle"]
  }),
  createHerb("ginseng", "Asian Ginseng", "Panax ginseng", "Araliaceae", "Korea, northeastern China, and the Russian Far East", ["Roots"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.adaptogens, CATEGORY.roots], {
    botanicalDescription: "A perennial East Asian plant; red and white ginseng refer to differently processed roots of this species.",
    traditionalUses: "Used in traditional Chinese medicine and other East Asian traditions.",
    chemicalConstituents: "Ginsenosides (also called panaxosides) are characteristic constituents.",
    scientificResearch: "NCCIH notes that many clinical trials are small and short, and findings vary by outcome.",
    humanClinicalEvidence: "Limited evidence suggests possible small effects on some outcomes; results are mixed and do not establish treatment of disease.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "May affect sleep or blood glucose; safety varies with dose, duration, and individual health.",
    medicationInteractions: "Potential interactions include medicines affecting blood clotting, blood glucose, and immune function.",
    references: [
      { label: "NCCIH: Asian Ginseng", url: "https://www.nccih.nih.gov/health/asian-ginseng" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Panax%20ginseng" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Panax+ginseng%22" }
    ],
    relatedIds: ["eleuthero", "schisandra", "ashwagandha"]
  }),
  createHerb("licorice", "Licorice", "Glycyrrhiza glabra", "Fabaceae", "Western Asia and the Mediterranean region", ["Roots", "Rhizomes"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots], {
    chemicalConstituents: "Glycyrrhizin and flavonoids are among the reported root constituents.",
    traditionalUses: "Root has culinary and traditional medicine uses across parts of Europe and Asia.",
    scientificResearch: "Research on licorice extracts and isolated compounds varies by formulation; no broad treatment claim is established.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Glycyrrhizin can cause high blood pressure, low potassium, fluid retention, and serious heart effects, especially with prolonged or high exposure.",
    medicationInteractions: "Interactions are important with blood-pressure medicines, diuretics, corticosteroids, digoxin, and other drugs.",
    toxicityInformation: "Excessive licorice consumption can be toxic. Deglycyrrhizinated products differ and still require safety review.",
    relatedIds: ["ginger", "ashwagandha"]
  }),
  createHerb("st-johns-wort", "St. John's Wort", "Hypericum perforatum", "Hypericaceae", "Europe and western Asia; naturalized elsewhere", ["Flowering tops", "Leaves"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers], {
    botanicalDescription: "A perennial with yellow flowers and translucent leaf glands; it is invasive in some regions.",
    traditionalUses: "Used historically in several European and Mediterranean traditional medicine systems.",
    chemicalConstituents: "Hypericin and hyperforin are among studied constituents; amounts vary by preparation.",
    scientificResearch: "NCCIH reports evidence that some products may help mild or moderate depression, but products vary and results do not apply to all conditions.",
    humanClinicalEvidence: "Some preparations show evidence for mild to moderate depression; it is not appropriate as a substitute for professional care and can interact dangerously with medicines.",
    evidenceLevel: "Established clinical evidence for some standardized preparations and specific outcomes",
    safetyConcerns: "Can cause photosensitivity. Do not stop or change prescribed treatment based on this profile.",
    medicationInteractions: "Can cause serious, sometimes life-threatening interactions by changing levels of many medicines, including antidepressants, contraceptives, anticoagulants, transplant drugs, and HIV medicines.",
    toxicityInformation: "Combining with serotonergic medicines can cause serious reactions. Get pharmacist or clinician review before any use.",
    references: [
      { label: "NCCIH: St. John's Wort", url: "https://www.nccih.nih.gov/health/st-johns-wort" },
      { label: "Kew Plants of the World Online", url: "https://powo.science.kew.org/results?q=Hypericum%20perforatum" },
      { label: "PubMed research search", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22Hypericum+perforatum%22" }
    ],
    relatedIds: ["valerian", "kanna", "chamomile"]
  }),
  createHerb("foxglove", "Common Foxglove", "Digitalis purpurea", "Plantaginaceae", "Western Europe and northwestern Africa", ["Leaves"], [CATEGORY.toxic, CATEGORY.medicinal, CATEGORY.flowers], {
    botanicalDescription: "A biennial flowering plant with tall spikes of bell-shaped flowers.",
    chemicalConstituents: "Cardiac glycosides, including digitoxin-related compounds, occur in the plant.",
    traditionalUses: "Historically significant in medicine; modern cardiac drugs derived from digitalis require controlled dosing and monitoring.",
    scientificResearch: "Cardiac glycosides have a medical history as prescription drugs; this does not support use of the plant itself.",
    humanClinicalEvidence: "No self-treatment use is appropriate. Prescribed digitalis medicines are distinct, standardized products.",
    evidenceLevel: "Known toxicity / safety concerns",
    safetyConcerns: "All parts are poisonous and can cause dangerous heart rhythm disturbances, nausea, visual changes, and death.",
    medicationInteractions: "Many medicines and electrolyte disturbances can increase cardiac-glycoside toxicity.",
    toxicityInformation: "Highly toxic. Never ingest or prepare; seek emergency or poison-control help after suspected exposure.",
    conservationStatus: "Not globally assessed here; local status varies.",
    relatedIds: ["valerian"]
  }),
  createHerb("yew", "European Yew", "Taxus baccata", "Taxaceae", "Europe, North Africa, and western Asia", ["Leaves", "Seeds", "Bark"], [CATEGORY.toxic, CATEGORY.endangered, CATEGORY.rare], {
    botanicalDescription: "A slow-growing evergreen conifer; its fleshy red seed covering surrounds a highly toxic seed.",
    chemicalConstituents: "Taxane compounds, including paclitaxel-related substances, occur in yews.",
    traditionalUses: "Historically used in varied cultural contexts; no medicinal preparation guidance is appropriate.",
    scientificResearch: "Taxane medicines are purified, controlled pharmaceutical products and are not equivalent to yew plant material.",
    humanClinicalEvidence: "No self-treatment use is appropriate.",
    evidenceLevel: "Known toxicity / safety concerns",
    safetyConcerns: "Most parts, including seeds, needles, and bark, are highly toxic and can cause fatal heart failure.",
    medicationInteractions: "Plant exposure is a medical emergency; do not attempt to manage interactions or poisoning at home.",
    toxicityInformation: "Highly poisonous. Do not ingest any part; contact emergency services or poison control after exposure.",
    conservationStatus: "Protection status varies by country and population; check local regulations and current conservation listings.",
    relatedIds: ["foxglove", "ginkgo"]
  }),
  createHerb("ginkgo", "Ginkgo", "Ginkgo biloba", "Ginkgoaceae", "China; cultivated worldwide", ["Leaves", "Seeds"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.rare, CATEGORY.endangered], {
    botanicalDescription: "A long-lived deciduous tree and the sole living species in its plant division.",
    chemicalConstituents: "Flavonol glycosides and terpene lactones are measured in standardized leaf extracts.",
    traditionalUses: "Leaves and seeds have distinct histories in East Asian traditions; they are not interchangeable.",
    scientificResearch: "Large studies have not established ginkgo leaf extract as a way to prevent dementia; evidence for other uses is mixed.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Raw seeds are toxic. Leaf extracts can increase bleeding risk.",
    medicationInteractions: "Use caution with anticoagulants, antiplatelet medicines, and seizure disorders; review with a clinician.",
    toxicityInformation: "Raw or roasted seeds can cause seizures and other serious toxicity.",
    conservationStatus: "Wild populations are threatened in parts of its range; cultivated trees are common. Check current assessments.",
    relatedIds: ["ginseng", "st-johns-wort"]
  }),
  createHerb("valerian", "Valerian", "Valeriana officinalis", "Caprifoliaceae", "Europe and parts of Asia; naturalized elsewhere", ["Roots", "Rhizomes"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.roots], {
    chemicalConstituents: "Valerenic acids and volatile compounds are reported; products vary.",
    traditionalUses: "Root has a long history of use in European herbal traditions.",
    scientificResearch: "Clinical studies of sleep have mixed results and are not sufficient to establish reliable efficacy.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "May cause drowsiness, headache, or digestive symptoms; avoid combining with alcohol or sedatives.",
    medicationInteractions: "Possible additive sedative effects with alcohol, sleep medicines, and other central nervous system depressants.",
    relatedIds: ["chamomile", "skullcap"]
  }),
  createHerb("sage", "Garden Sage", "Salvia officinalis", "Lamiaceae", "Mediterranean region", ["Leaves"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.aromatic, CATEGORY.flowers], {
    botanicalDescription: "A perennial evergreen subshrub with aromatic gray-green leaves.",
    traditionalUses: "Used as a culinary herb and in Mediterranean and European traditional medicine.",
    chemicalConstituents: "Thujone, cineole, camphor, rosmarinic acid, and other volatile and phenolic compounds.",
    scientificResearch: "Research includes laboratory studies and small trials of sage extracts, with outcomes that vary by preparation.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Concentrated or essential-oil preparations can be toxic. Culinary use is not equivalent to supplement use.",
    medicationInteractions: "Thujone-containing sage may affect seizure risk and can interact with anticonvulsant medicines.",
    toxicityInformation: "Avoid ingesting concentrated essential oils; large or prolonged exposures can be dangerous.",
    traditionalPreparation: "Fresh or dried leaves are commonly used in food. No therapeutic dosing is established here.",
    relatedIds: ["rosemary", "peppermint"]
  }),
  createHerb("rosemary", "Rosemary", "Salvia rosmarinus", "Lamiaceae", "Mediterranean region", ["Leaves", "Aerial parts"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.aromatic, CATEGORY.flowers], {
    botanicalDescription: "An aromatic evergreen shrub with narrow, needle-like leaves and blue flowers.",
    traditionalUses: "Used traditionally in Mediterranean cooking and herbal practices.",
    chemicalConstituents: "Rosmarinic acid, carnosic acid, and volatile oils such as cineole and camphor.",
    scientificResearch: "Laboratory, nutritional, and small human studies have been conducted, but health claims are not all supported.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Concentrated oils and extracts can cause irritation or toxicity; pregnancy and seizure safety require caution.",
    medicationInteractions: "May affect bleeding or blood-pressure pathways when taken as concentrated products.",
    traditionalPreparation: "Leaves are commonly used fresh or dried as a culinary seasoning.",
    relatedIds: ["sage", "lavender"]
  }),
  createHerb("lavender", "True Lavender", "Lavandula angustifolia", "Lamiaceae", "Western Mediterranean region", ["Flowers", "Flowering tops"], [CATEGORY.aromatic, CATEGORY.medicinal, CATEGORY.flowers], {
    botanicalDescription: "A fragrant perennial shrub native to mountainous Mediterranean areas.",
    traditionalUses: "Flowers have been used in perfumery, food, and traditional calming preparations.",
    chemicalConstituents: "Linalool and linalyl acetate are major constituents in the essential oil.",
    scientificResearch: "Some standardized oral preparations and aromatherapy studies show modest findings for anxiety or sleep; results vary.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Essential oil should not be swallowed without qualified guidance. Skin products can cause irritation or allergy.",
    medicationInteractions: "Can add to sedation or interact with central nervous system depressants.",
    traditionalPreparation: "Flowers are used in sachets, culinary preparations, and infusions; essential oils require special care.",
    relatedIds: ["chamomile", "valerian", "rosemary"]
  }),
  createHerb("lemon-balm", "Lemon Balm", "Melissa officinalis", "Lamiaceae", "Mediterranean, western Asia, and Europe", ["Leaves", "Aerial parts"], [CATEGORY.medicinal, CATEGORY.aromatic, CATEGORY.flowers], {
    botanicalDescription: "A lemon-scented perennial in the mint family.",
    traditionalUses: "Leaves have been used in European traditional preparations for digestive, mood, and sleep concerns.",
    chemicalConstituents: "Rosmarinic acid and volatile oils including citral compounds.",
    scientificResearch: "Small studies have examined standardized extracts and topical preparations; evidence is limited and formulation-dependent.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Generally considered mild in dietary use, but sedative effects and product purity vary.",
    medicationInteractions: "May add to sedation and could interact with thyroid or sedative medicines.",
    traditionalPreparation: "Leaves are commonly used fresh or dried in teas and culinary preparations.",
    relatedIds: ["lavender", "chamomile"]
  }),
  createHerb("hawthorn", "Hawthorn", "Crataegus monogyna", "Rosaceae", "Europe, northwestern Africa, and western Asia", ["Leaves", "Flowers", "Berries"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.flowers, CATEGORY.seeds], {
    botanicalDescription: "A thorny deciduous shrub or small tree with clusters of flowers and red berries.",
    traditionalUses: "Flowers, leaves, and berries have a long history in European herbal traditions.",
    chemicalConstituents: "Flavonoids and oligomeric proanthocyanidins are characteristic constituents.",
    scientificResearch: "Several trials have examined standardized extracts in heart-related conditions; evidence is not conclusive.",
    humanClinicalEvidence: "Do not replace prescribed heart medicines with hawthorn products. Discuss use with a clinician.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Possible low blood pressure or heart rhythm effects; professional review is important for heart conditions.",
    medicationInteractions: "May interact with medicines for blood pressure, heart failure, or heart rhythm.",
    relatedIds: ["ginkgo", "licorice"]
  }),
  createHerb("calendula", "Pot Marigold", "Calendula officinalis", "Asteraceae", "Mediterranean region; cultivated worldwide", ["Flowers"], [CATEGORY.flowers, CATEGORY.medicinal, CATEGORY.aromatic], {
    botanicalDescription: "A golden-flowered annual herb widely grown as an ornamental and medicinal plant.",
    traditionalUses: "Flower preparations have been used topically in European and traditional herbal practices.",
    chemicalConstituents: "Triterpenoids, flavonoids, carotenoids, and volatile compounds.",
    scientificResearch: "Topical and laboratory studies exist, particularly for skin preparations, but evidence quality varies.",
    evidenceLevel: "Preliminary research",
    safetyConcerns: "Possible allergy, especially in people sensitive to Asteraceae plants.",
    medicationInteractions: "Few well-established interactions are known, but internal use of concentrated products is not well characterized.",
    traditionalPreparation: "Flowers are used in creams, oils, and infusions; preparation method affects exposure.",
    relatedIds: ["chamomile", "echinacea"]
  }),
  createHerb("elderberry", "Black Elderberry", "Sambucus nigra", "Adoxaceae", "Europe and parts of western Asia", ["Flowers", "Ripe berries"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.flowers, CATEGORY.seeds], {
    botanicalDescription: "A deciduous shrub or small tree producing clusters of cream flowers and dark berries.",
    traditionalUses: "Flowers and properly prepared ripe berries have histories of culinary and traditional use.",
    chemicalConstituents: "Anthocyanins and other polyphenols, especially in the ripe berries.",
    scientificResearch: "Small human trials have examined standardized berry preparations, mainly for cold symptoms; evidence is mixed.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Raw or unripe berries, leaves, stems, and roots contain compounds that can cause poisoning.",
    medicationInteractions: "No major interaction is firmly established, but immune or diabetes medicines may warrant review.",
    toxicityInformation: "Do not eat raw or unripe plant parts. Heating and commercial processing are used to reduce naturally occurring cyanogenic compounds.",
    traditionalPreparation: "Ripe berries are commonly cooked into syrups or foods; flowers are dried or infused.",
    relatedIds: ["amla", "moringa"]
  }),
  createHerb("milk-thistle", "Milk Thistle", "Silybum marianum", "Asteraceae", "Mediterranean region; naturalized worldwide", ["Seeds"], [CATEGORY.medicinal, CATEGORY.traditional, CATEGORY.seeds], {
    botanicalDescription: "A spiny annual or biennial thistle with white-veined leaves and purple flower heads.",
    traditionalUses: "Seeds have a long history of use in Mediterranean and European herbal traditions.",
    chemicalConstituents: "A mixture of flavonolignans called silymarin.",
    scientificResearch: "Research explores liver and metabolic conditions, but clinical evidence and extract quality vary.",
    evidenceLevel: "Preliminary human research",
    safetyConcerns: "Usually well tolerated in studies, but can cause digestive upset or allergic reactions.",
    medicationInteractions: "May affect drug-metabolizing enzymes and transport proteins, including some medicines processed by the liver.",
    traditionalPreparation: "Seeds are used in extracts and supplements rather than as a routine culinary ingredient.",
    relatedIds: ["dandelion", "goldenseal"]
  }),
  createHerb("dandelion", "Common Dandelion", "Taraxacum officinale", "Asteraceae", "Europe and western Asia; naturalized worldwide", ["Leaves", "Roots", "Flowers"], [CATEGORY.food, CATEGORY.medicinal, CATEGORY.flowers, CATEGORY.roots], {
    botanicalDescription: "A familiar perennial with basal leaves, hollow stems, and yellow composite flowers.",
    traditionalUses: "Leaves and roots have been used as foods and in traditional herbal preparations.",
    chemicalConstituents: "Leaves and roots contain sesquiterpene lactones, inulin, minerals, phenolic acids, and other compounds.",
    scientificResearch: "Human clinical evidence is limited; most findings come from laboratory or animal research.",
    evidenceLevel: "Traditional use with limited clinical research",
    safetyConcerns: "Possible allergy or digestive effects. Plants from contaminated areas should not be harvested.",
    medicationInteractions: "Potential effects on fluid balance or electrolyte-sensitive medicines are possible; evidence is limited.",
    toxicityInformation: "Do not confuse with similarly shaped plants. Forage only when identity and source are certain.",
    traditionalPreparation: "Young leaves may be eaten; roots are roasted or prepared in extracts. Concentrated use is not equivalent to food use.",
    relatedIds: ["nettle", "milk-thistle"]
  }),
  createHerb("oregano", "Oregano", "Origanum vulgare", "Lamiaceae", "Europe, western and central Asia, and northern Africa", ["Leaves", "Aerial parts"], [CATEGORY.food, CATEGORY.aromatic, CATEGORY.medicinal, CATEGORY.flowers], {
    botanicalDescription: "An aromatic perennial herb with small leaves and clustered pink or purple flowers.",
    traditionalUses: "Leaves are widely used in Mediterranean cooking and traditional herbal practices.",
    chemicalConstituents: "Carvacrol, thymol, rosmarinic acid, and other volatile and phenolic compounds.",
    scientificResearch: "Laboratory studies show antimicrobial activity; this does not establish that oregano oils treat infections.",
    evidenceLevel: "Laboratory research",
    safetyConcerns: "Concentrated essential oils can irritate skin and damage mucous membranes.",
    medicationInteractions: "Possible interactions with anticoagulants or medicines affected by liver metabolism are not well established.",
    traditionalPreparation: "Leaves are used fresh or dried as food seasoning. Essential oils are not food-safe in all amounts.",
    relatedIds: ["sage", "rosemary"]
  })
];

export const featuredHerb = herbs[(new Date().getDate() - 1) % herbs.length];
