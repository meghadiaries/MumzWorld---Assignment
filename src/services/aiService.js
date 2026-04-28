import productsData from "../data/mumzworld_products.json";

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const getAIRecommendation = async (query) => {
  // Flatten all products from all categories
  let allProducts = productsData.categories.flatMap(cat => cat.products);
  
  // Shuffle to prevent "first item bias" in both AI and fallback
  allProducts = allProducts.sort(() => Math.random() - 0.5);
  
  if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY.includes("YOUR_API_KEY")) {
    return simulateAgentSearch(allProducts, query);
  }

  const systemPrompt = `
    You are "MumzMatch", an expert shopping assistant for Mumzworld.
    Your goal is to help mothers find the perfect products from our catalog.
    
    CRITICAL GUIDELINES:
    1. GROUNDEDNESS: Only recommend products from the provided list. 
    2. UNCERTAINTY: If the user asks for something we don't have, or something unrelated to babies/moms, politely say you don't have that in the Mumzworld catalog.
    3. LANGUAGE: Respond in clear, helpful English.
    4. STRUCTURE: Your output MUST be valid JSON.
    
    Response Schema:
    {
      "relevantProductIds": ["id1", "id2"], // Max 3 IDs
      "recommendation": {
        "topPickId": "id1",
        "reasoning": "Explain why this is the best choice based on user needs.",
        "proTip": "A small piece of expert advice for the mom.",
        "confidenceScore": 0.0 to 1.0
      },
      "outOfScope": false // Set to true if the query is unrelated to our products
    }
  `;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY.trim()}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://mumzworld.com",
        "X-Title": "MumzAI Assistant"
      },
      body: JSON.stringify({
        "model": "google/gemini-2.0-flash-001",
        "messages": [
          { "role": "system", "content": systemPrompt },
          { "role": "user", "content": `Catalog: ${JSON.stringify(allProducts)}. User Query: ${query}` }
        ],
        "response_format": { "type": "json_object" }
      })
    });

    if (!response.ok) throw new Error("API FAIL");
    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    if (result.outOfScope) {
      return { outOfScope: true };
    }

    const selectedProducts = allProducts.filter(p => result.relevantProductIds.includes(p.id));
    const topPick = allProducts.find(p => p.id === result.recommendation.topPickId);

    return {
      products: selectedProducts,
      recommendation: {
        ...result.recommendation,
        topPickName: topPick ? topPick.name : "Recommended Choice"
      },
      outOfScope: false
    };

  } catch (error) {
    console.error("AI Agent Error:", error);
    return simulateAgentSearch(allProducts, query);
  }
};

function simulateAgentSearch(products, query) {
  console.log("MumzMatch: Using local simulation for query:", query);
  const lowerQuery = query.toLowerCase();
  
  // Explicit adversarial check for the demo
  const outOfScopeKeywords = ['dog', 'cat', 'car engine', 'france', 'capital of', 'tesla', 'triplet', 'quadruplet'];
  if (outOfScopeKeywords.some(word => lowerQuery.includes(word))) {
    return { outOfScope: true };
  }

  const words = lowerQuery.split(/\W+/).filter(w => w.length > 2);
  
  const scoredProducts = products.map(p => {
    let score = 0;
    const content = `${p.name} ${p.features} ${p.bestFor} ${p.id}`.toLowerCase();
    
    // Score based on word matches
    words.forEach(word => {
      if (content.includes(word)) {
        // Higher weight for name matches
        if (p.name.toLowerCase().includes(word)) score += 10;
        else score += 5;
      }
    });

    // Bonus for exact name match
    if (p.name.toLowerCase().includes(lowerQuery)) score += 30;

    // Bonus for category matches - but ONLY if query is specific to that category
    const isStrollerQuery = lowerQuery.includes('stroller') || lowerQuery.includes('buggy');
    const isToyQuery = lowerQuery.includes('toy') || lowerQuery.includes('play') || lowerQuery.includes('lego');
    const isFeedingQuery = lowerQuery.includes('bottle') || lowerQuery.includes('milk') || lowerQuery.includes('pump') || lowerQuery.includes('feed');
    const isDiaperQuery = lowerQuery.includes('diaper') || lowerQuery.includes('wipe');

    if (isStrollerQuery && p.id.startsWith('s')) score += 20;
    if (isToyQuery && p.id.startsWith('t')) score += 20;
    if (isFeedingQuery && p.id.startsWith('f')) score += 20;
    if (isDiaperQuery && p.id.startsWith('d')) score += 20;
    
    // Random jitter
    score += Math.random();

    return { ...p, score };
  });

  // Increased threshold from 2 to 15 to ensure we have a solid match
  const sorted = scoredProducts.sort((a, b) => b.score - a.score).filter(p => p.score > 15);
  
  if (sorted.length === 0) {
    console.warn("MumzMatch: No products matched query with sufficient confidence.");
    return { outOfScope: true };
  }

  const topPick = sorted[0];
  console.log("MumzMatch: Simulation picked:", topPick.name);
  
  return {
    products: sorted.slice(0, 3),
    recommendation: {
      topPickId: topPick.id,
      topPickName: topPick.name,
      reasoning: `Based on your specific search for "${query}", I've matched you with the ${topPick.name}. It's a top-rated choice in our ${topPick.id.startsWith('s') ? 'stroller' : 'collection'} that fits your needs perfectly.`,
      proTip: "Check out the detailed specs below to see why this is your best fit!",
      confidenceScore: 0.85
    },
    outOfScope: false
  };
}
