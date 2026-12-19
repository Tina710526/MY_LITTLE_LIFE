/* AI API bridge. Never put API keys here. */
const MLL_API_BASE = "https://my-little-life.onrender.com";

async function mllCallAI(action, context = {}) {
  if (
    MLL_API_BASE.includes("YOUR-BACKEND") ||
    MLL_API_BASE.includes("YOUR_BACKEND")
  ) {
    throw new Error("AI 後端尚未部署，請設定 Render 網址。");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(`${MLL_API_BASE}/api/ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, context }),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.ok) {
      throw new Error(data.detail || `AI 服務錯誤 (${response.status})`);
    }

    return data.data;

  } catch (e) {
    if (e.name === "AbortError") {
      throw new Error("AI 回應逾時，請稍後再試。");
    }
    throw e;

  } finally {
    clearTimeout(timer);
  }
}

const MLL_AI = {
  
npcChat: (npcId, choice, relationship, playerName, memory = {}) =>
  mllCallAI("npc_chat", {
    npc_id: npcId,
    choice,
    relationship,
    player_name: playerName,
    memory
  }),


  generateTask: player =>
    mllCallAI("generate_task", {
      level: player.level,
      money: player.money,
      energy: player.energy,
      category: "隨機"
    }),

  lifeAdvisor: context =>
    mllCallAI("life_advisor", context),

  randomEvent: (location, level) =>
    mllCallAI("generate_event", { location, level }),

  evaluateTask: (task, playerAction, playerLevel) =>
    mllCallAI("evaluate_task", {
      task,
      player_action: playerAction,
      player_level: playerLevel
    })
};
