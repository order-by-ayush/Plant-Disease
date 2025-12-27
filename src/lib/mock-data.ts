export const diseases = [
  {
    id: "apple-scab",
    name: "Apple Scab",
    plant: "Apple & Crabapple",
    imageUrlId: "disease-apple-scab",
    description: "Apple scab is a common disease of trees in the rose family that is caused by the fungus Venturia inaequalis. It can cause significant cosmetic damage to fruit and, in severe cases, leaf loss.",
    symptoms: [
      "Olive-green to brown spots on leaves, fruit, and twigs.",
      "Spots may have a velvety texture.",
      "Infected leaves may become twisted and puckered.",
      "Fruit lesions become dark, corky, and cracked.",
    ],
    prevention: [
      "Choose resistant varieties when planting.",
      "Rake and destroy fallen leaves in autumn to reduce overwintering fungus.",
      "Prune trees to improve air circulation, which helps leaves dry faster.",
      "Apply fungicides from bud break until mid-summer.",
    ],
  },
  {
    id: "tomato-blight",
    name: "Tomato Late Blight",
    plant: "Tomato & Potato",
    imageUrlId: "disease-tomato-blight",
    description: "Late blight, caused by the oomycete Phytophthora infestans, is a devastating disease of tomatoes and potatoes. It spreads rapidly in cool, wet weather and can destroy an entire crop.",
    symptoms: [
      "Large, dark, water-soaked spots on leaves and stems.",
      "A white, fuzzy mold may appear on the underside of leaves.",
      "Stems can become brittle and break.",
      "Fruit develops large, firm, brown, greasy-looking lesions.",
    ],
    prevention: [
      "Plant certified disease-free seeds and plants.",
      "Ensure good spacing between plants for air circulation.",
      "Water at the base of the plant to keep foliage dry.",
      "Monitor weather forecasts; apply preventative fungicides before cool, wet periods.",
    ],
  },
  {
    id: "powdery-mildew",
    name: "Powdery Mildew",
    plant: "Various (Cucurbits, Roses, etc.)",
    imageUrlId: "disease-powdery-mildew",
    description: "Powdery mildew is a fungal disease that affects a wide range of plants. It is easily recognizable by its white, powdery spots on leaves and stems. While not usually fatal, it can reduce photosynthesis and weaken the plant.",
    symptoms: [
      "White, powdery patches on the upper surface of leaves, stems, and flowers.",
      "Infected leaves may turn yellow and drop prematurely.",
      "Distorted shoot growth and flowers.",
    ],
    prevention: [
      "Provide good air circulation by not overcrowding plants.",
      "Avoid overhead watering to reduce humidity.",
      "Plant in sunny locations, as mildew often thrives in shade.",
      "Horticultural oils, neem oil, and potassium bicarbonate-based sprays can be effective.",
    ],
  },
];

export const articles = [
  {
    slug: "introduction-to-sustainable-farming",
    title: "An Introduction to Sustainable Farming",
    excerpt: "Learn the core principles of sustainable agriculture and how it benefits both the environment and your harvest.",
    author: "Jane Doe",
    date: "2024-05-15",
    imageUrlId: "article-sustainable-farming",
    content: `
      <p>Sustainable farming is a holistic approach to agriculture that focuses on producing food in a way that is ecologically sound, economically viable, and socially just. It's about working with nature, not against it, to create a resilient and productive food system for generations to come.</p>
      <h3 class="font-headline text-2xl mt-6 mb-2">Key Principles</h3>
      <ul>
        <li><strong>Environmental Health:</strong> Building and maintaining healthy soil, managing water wisely, minimizing air and water pollution, and promoting biodiversity.</li>
        <li><strong>Economic Profitability:</strong> Ensuring that farms can be profitable and provide a stable livelihood for farmers.</li>
        <li><strong>Social and Economic Equity:</strong> Promoting fair treatment for farmworkers and supporting local communities.</li>
      </ul>
      <h3 class="font-headline text-2xl mt-6 mb-2">Getting Started</h3>
      <p>Simple steps like composting, using cover crops, and practicing crop rotation can make a big difference. These methods help to build soil fertility, reduce the need for chemical fertilizers, and naturally suppress pests and diseases. By embracing sustainable practices, you're not just growing food; you're cultivating a healthier planet.</p>
    `,
  },
  {
    slug: "natural-pest-control-methods",
    title: "Effective Natural Pest Control Methods",
    excerpt: "Discover how to manage garden pests without resorting to harsh chemicals. Protect your plants and the ecosystem.",
    author: "John Smith",
    date: "2024-05-20",
    imageUrlId: "article-pest-control",
    content: `
      <p>A healthy garden is a balanced ecosystem. While some insects are pests, many are beneficial, preying on the very critters that want to eat your plants. The goal of natural pest control is not to eliminate all insects but to keep pest populations in check and encourage a thriving environment for their natural predators.</p>
      <h3 class="font-headline text-2xl mt-6 mb-2">Integrated Pest Management (IPM)</h3>
      <p>IPM is a strategy that focuses on long-term prevention. Here are some key techniques:</p>
      <ul>
        <li><strong>Biological Control:</strong> Introduce or attract beneficial insects like ladybugs, lacewings, and parasitic wasps. Planting flowers like dill and yarrow can help.</li>
        <li><strong>Cultural Control:</strong> Use crop rotation, companion planting (e.g., planting marigolds near tomatoes), and proper sanitation to disrupt pest cycles.</li>
        <li><strong>Mechanical Control:</strong> Use physical barriers like row covers, hand-pick larger pests like tomato hornworms, or use traps.</li>
        <li><strong>Soft Chemicals:</strong> If you must spray, opt for insecticidal soaps, horticultural oils, or neem oil, which have a lower impact on beneficial insects and the environment.</li>
      </ul>
    `,
  },
  {
    slug: "the-importance-of-soil-health",
    title: "Why Soil Health is the Foundation of a Great Garden",
    excerpt: "Dive deep into the world beneath your feet. Healthy soil means healthy plants. Here's how to build it.",
    author: "Emily White",
    date: "2024-05-25",
    imageUrlId: "article-soil-health",
    content: `
      <p>Healthy soil is a living, breathing ecosystem teeming with billions of bacteria, fungi, and other microorganisms. These tiny helpers are essential for cycling nutrients, retaining moisture, and defending plants against diseases. When you focus on feeding your soil, your soil will, in turn, feed your plants.</p>
      <h3 class="font-headline text-2xl mt-6 mb-2">Building Your Soil</h3>
      <ul>
        <li><strong>Add Organic Matter:</strong> Compost is the single best ingredient for your soil. It improves structure, water retention, and provides a slow-release source of nutrients. Add a fresh layer every year.</li>
        <li><strong>Keep it Covered:</strong> Use mulch (like straw, wood chips, or shredded leaves) or plant cover crops (like clover or vetch) to protect the soil from erosion, suppress weeds, and retain moisture.</li>
        <li><strong>Minimize Tilling:</strong> Tilling can destroy soil structure and harm beneficial organisms. Practice no-till or reduced-tillage methods where possible.</li>
        <li><strong>Test Your Soil:</strong> A simple soil test can tell you about your soil's pH and nutrient levels, allowing you to amend it precisely for what your plants need.</li>
      </ul>
    `,
  },
];
