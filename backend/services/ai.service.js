import ai from "../config/gemini.js";

/**
 * Analyzes locomotive mechanical faults and outputs structured analytical insights.
 * @param {String} description - The raw issue description logged by the floor engineer.
 * @param {String} machineName - The name/class of the locomotive machine tool.
 * @returns {Object} Structured analysis containing category, cause, solution, priority, summary.
 */
export const analyzeMaintenanceIssue = async (description, machineName = "Unknown Asset") => {
  try {
    const prompt = `
      You are an expert AI locomotive engineer and industrial diagnostic systems expert at Banaras Locomotive Works (BLW).
      Analyze the following maintenance issue logged on the shop floor for machine asset: "${machineName}".
      
      Issue Description:
      "${description}"
      
      Provide a highly precise, technical diagnostic analysis strict to Indian Railways standard operating frameworks.
      You MUST respond with a valid, clean JSON object matching the exact keys below. Do not include markdown wraps like \`\`\`json or trailing commentary.

      {
        "category": "Must be exactly one of these five options: Electrical, Mechanical, Hydraulic, Software, Safety",
        "suggestedPriority": "Must be exactly one of these three options: Low, Medium, High",
        "possibleCause": "A granular technical breakdown of the potential physical or software failure root cause.",
        "recommendedSolution": "Step-by-step engineering rectification actions to safely resolve the issue according to standard workflow guidelines.",
        "maintenanceSummary": "A concise, single-paragraph executive summary detailing the operational threat level and core problem for supervisors."
      }
    `;

    // Calling the standard gemini-2.5 model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const responseText = response.text ? response.text.trim() : "";
    
    // Safety sanitization to remove occasional markdown code fences injected by LLMs
    const cleanJsonString = responseText
      .replace(/^```json\s*/i, "")
      .replace(/```$/, "")
      .trim();

    const result = JSON.parse(cleanJsonString);

    // Schema structural fallback enforcement validation logic
    return {
      category: ["Electrical", "Mechanical", "Hydraulic", "Software", "Safety"].includes(result.category) 
        ? result.category 
        : "Mechanical",
      priority: ["Low", "Medium", "High"].includes(result.suggestedPriority) 
        ? result.suggestedPriority 
        : "Medium",
      possibleCause: result.possibleCause || "Root cause unknown. Visual physical diagnostics inspection mandatory.",
      recommendedSolution: result.recommendedSolution || "Isolate target machine grid and review electrical/mechanical schematics.",
      maintenanceSummary: result.maintenanceSummary || "Maintenance alert raised for shop floor processing queue."
    };
  } catch (error) {
    console.error("Gemini Analytical Core Failure Sequence:", error);
    // Graceful enterprise fallback structure avoiding runtime ticket blocking crashes
    return {
      category: "Mechanical",
      priority: "Medium",
      possibleCause: "AI Engine offline. Manual diagnostics inspection required due to communication timeout.",
      recommendedSolution: "Review engineering print manuals and check physical sensor telemetry signals manually.",
      maintenanceSummary: "Ticket created successfully. Automated AI diagnostic reports are temporarily unavailable."
    };
  }
};