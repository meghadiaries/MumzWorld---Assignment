export const getAIComparison = async (query, preferences) => {
  // Simulate network latency (2-3 seconds) to feel like a real AI
  await new Promise(resolve => setTimeout(resolve, 2000));

  const lowerQuery = query.toLowerCase();
  const lowerPrefs = (preferences || '').toLowerCase();

  // Mock database
  if (lowerQuery.includes('stroller')) {
    const wantsLightweight = lowerPrefs.includes('light') || lowerPrefs.includes('travel') || lowerQuery.includes('travel') || lowerQuery.includes('light');
    
    let winner = wantsLightweight ? "Babyzen YOYO2" : "Uppababy Vista V2";
    let reasoning = wantsLightweight 
      ? "Since you specifically emphasized wanting a lightweight or travel-friendly option, the Babyzen YOYO2 is the perfect fit. It's incredibly light and folds small enough for airplane overhead bins."
      : "Based on typical needs, the Uppababy Vista V2 offers the most versatility for a growing family. It's robust and expandable.";
    
    let reviews = wantsLightweight 
      ? [
          { author: "Sarah M.", text: "I bought this because I needed something lightweight for my bad back, and it's a lifesaver! I can carry it with one hand." },
          { author: "Emily R.", text: "Perfect for travel and very easy to carry up the stairs in our apartment." }
        ]
      : [
          { author: "Jessica T.", text: "It is heavy, but the smooth ride makes up for it. I love how much I can fit in the basket." },
          { author: "Amanda L.", text: "We use it every day. It feels so sturdy and luxurious compared to our old lightweight stroller." }
        ];

    return {
      products: [
        {
          id: 1,
          name: "Bugaboo Fox 5 Stroller",
          priceRange: "AED 5,200 - AED 5,500",
          features: "Advanced suspension, one-hand fold, spacious bassinet",
          bestFor: "Growing families, everyday luxury in the UAE",
          pros: ["Extremely smooth ride on all terrains", "Premium fabrics", "Converts to double stroller"],
          cons: ["Heavy and bulky for mall elevators", "Premium price point"]
        },
        {
          id: 2,
          name: "Doona Infant Car Seat & Stroller",
          priceRange: "AED 1,600 - AED 1,800",
          features: "Car seat that converts to stroller instantly",
          bestFor: "Dubai city living, frequent taxi users",
          pros: ["No need to carry separate car seat", "Perfect for quick supermarket errands", "Compact"],
          cons: ["Outgrown quickly (usually by 1 year)", "Very little storage space"]
        },
        {
          id: 3,
          name: "Bugaboo Butterfly Travel Stroller",
          priceRange: "AED 1,900 - AED 2,100",
          features: "Ultra-compact 1-second fold, airplane cabin approved",
          bestFor: "Frequent flyers, minimalists",
          pros: ["Fits in Emirates overhead bin", "Lightweight", "Large seat for a travel stroller"],
          cons: ["Small wheels struggle on sand", "Bumper bar sold separately"]
        }
      ],
      recommendation: {
        winner: winner === "Babyzen YOYO2" ? "Bugaboo Butterfly Travel Stroller" : "Bugaboo Fox 5 Stroller",
        reasoning: wantsLightweight 
          ? "Since you specifically emphasized wanting a lightweight or travel-friendly option, the Bugaboo Butterfly is the perfect fit. It's incredibly light, folds in one second, and fits in overhead bins for your travels."
          : "Based on typical needs, the Bugaboo Fox 5 offers the most versatility and luxury for everyday use around the UAE.",
        confidenceLevel: "High",
        whenNotToChoose: wantsLightweight ? "Do not choose the Butterfly if you plan to walk frequently on rough terrain like gravel or sand." : "Do not choose the Fox 5 if you live in an apartment without a large elevator, as its size will become a burden.",
        relevantReviews: wantsLightweight 
          ? [
              { author: "Fatima A.", text: "Bought this from Mumzworld before our trip to London. Best decision ever, it fits right in the overhead cabin!" },
              { author: "Sarah R.", text: "Folds in one second literally. Lifesaver when holding a baby in the other arm." }
            ]
          : [
              { author: "Aisha M.", text: "It is heavy, but the smooth ride at the Dubai Mall makes up for it. Huge basket for shopping." },
              { author: "Jessica L.", text: "Feels so sturdy and luxurious compared to our old lightweight stroller." }
            ]
      }
    };
  }

  if (lowerQuery.includes('monitor')) {
    const wantsNoWifi = lowerPrefs.includes('no wifi') || lowerPrefs.includes('hack') || lowerPrefs.includes('secure');
    
    let winner = wantsNoWifi ? "Infant Optics DXR-8 Pro" : "Nanit Pro Camera";
    let reasoning = wantsNoWifi 
      ? "Since you prioritized security or avoiding Wi-Fi, the Infant Optics is the best choice. It uses a closed-loop system so it cannot be hacked over the internet."
      : "For comprehensive sleep tracking and high-quality video to your phone, the Nanit Pro is widely considered the top tier choice.";

    let reviews = wantsNoWifi 
      ? [
          { author: "Rachel K.", text: "I was so paranoid about hackers, so this non-wifi monitor gives me absolute peace of mind." },
          { author: "Lauren B.", text: "The dedicated screen is great so I don't have to drain my phone battery to watch the baby." }
        ]
      : [
          { author: "Megan F.", text: "The sleep analytics are incredible. It helped us sleep train our daughter in 3 days." },
          { author: "Chloe P.", text: "Love that I can check in on him while I'm at work." }
        ];

    return {
      products: [
        {
          id: 1,
          name: "Nanit Pro Camera",
          priceRange: "$250 - $300",
          features: "Overhead view, sleep tracking, breathing monitoring",
          bestFor: "Data-driven parents, sleep training",
          pros: ["Crystal clear 1080p video", "Insights into baby's sleep patterns", "Breathing wear included"],
          cons: ["Requires Wi-Fi connection", "Advanced features require subscription"]
        },
        {
          id: 2,
          name: "Infant Optics DXR-8 Pro",
          priceRange: "$199 - $220",
          features: "Dedicated monitor screen, active noise reduction",
          bestFor: "Parents who want a reliable, non-WiFi option",
          pros: ["No Wi-Fi hacking risks", "Instant plug-and-play", "Interchangeable lenses"],
          cons: ["Range limited to house perimeter", "Screen battery degrades over time"]
        }
      ],
      recommendation: {
        winner: winner,
        reasoning: reasoning,
        confidenceLevel: "High",
        whenNotToChoose: winner === "Infant Optics DXR-8 Pro" ? "Do not choose this if you want to check on your baby from work or while away from the house, as it lacks a smartphone app." : "Do not choose Nanit if your home Wi-Fi is unreliable.",
        relevantReviews: reviews
      }
    };
  }

  // Generic fallback
  const wantsBudget = lowerPrefs.includes('cheap') || lowerPrefs.includes('low') || lowerPrefs.includes('budget');
  let winner = wantsBudget ? "Budget-Friendly Pick" : "Premium Option";
  let reasoning = wantsBudget 
    ? "Because you indicated a lower budget or preference for affordability, this pick gives you the best value for money."
    : "Based on typical products in this category, we recommend investing in the premium option if you plan to use it daily.";

  return {
    products: [
      {
        id: 1,
        name: "Premium Option",
        priceRange: "$150 - $200",
        features: "High quality materials, all bells and whistles",
        bestFor: "Long-term use, luxury feel",
        pros: ["Durable build", "Excellent customer support", "Aesthetic design"],
        cons: ["Expensive", "Might have features you don't use"]
      },
      {
        id: 2,
        name: "Budget-Friendly Pick",
        priceRange: "$40 - $60",
        features: "Core functionalities, lightweight",
        bestFor: "Occasional use, strict budgets",
        pros: ["Very affordable", "Gets the job done", "Easy to replace"],
        cons: ["Lower quality materials", "Lacks advanced features"]
      }
    ],
    recommendation: {
      winner: winner,
      reasoning: reasoning,
      confidenceLevel: "Medium",
      whenNotToChoose: "Do not choose the premium option if your baby will only use this item for a few months.",
      relevantReviews: [
        { author: "Verified Mom", text: "I was skeptical but the recommendation was spot on based on my needs!" },
        { author: "New Parent", text: "This saved me hours of researching." }
      ]
    }
  };
};
