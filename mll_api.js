/* MY LITTLE LIFE｜網站 AI API 呼叫工具
 * 放入 GitHub Pages 專案，例如 assets/js/mll_api.js
 * 把 MLL_API_BASE 改成部署後的後端網址；不要在這裡放 Gemini API Key。
 */
const MLL_API_BASE = "https://YOUR-BACKEND.onrender.com";

async function mllCallAI(action, context = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(`${MLL_API_BASE}/api/ai`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, context }), signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(result.detail || `AI 服務錯誤 (${response.status})`);
      error.status = response.status;
      throw error;
    }
    if (!result.ok) throw new Error("AI 回傳格式不正確");
    return result.data;
  } catch (error) {
    if (error.name === "AbortError") throw new Error("AI 回應時間較長，請稍後再試。");
    if (!navigator.onLine) throw new Error("目前沒有網路連線。");
    throw error;
  } finally { clearTimeout(timeout); }
}

const MLL_AI = {
  npcChat: (npcId, choice, relationship, playerName) => mllCallAI("npc_chat", {npc_id:npcId, choice, relationship, player_name:playerName}),
  generateTask: (player) => mllCallAI("generate_task", {level:player.level, money:player.money, energy:player.energy, category:"隨機"}),
  lifeAdvisor: (context) => mllCallAI("life_advisor", context),
  randomEvent: (location, level) => mllCallAI("generate_event", {location, level}),
  evaluateTask: (task, playerAction, playerLevel) => mllCallAI("evaluate_task", {task, player_action:playerAction, player_level:playerLevel})
};
