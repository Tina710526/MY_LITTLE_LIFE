import traceback
import os
import json
import time
from collections import defaultdict, deque
from typing import Any, Dict

from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

APP_NAME = "MY LITTLE LIFE AI API"
MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")
API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
if not API_KEY:
    raise RuntimeError("缺少 GEMINI_API_KEY，請在後端服務的 Environment Variables 設定。")
client = genai.Client(api_key=API_KEY)

app = FastAPI(title=APP_NAME, version="1.0.0")
origins = [x.strip() for x in os.getenv("ALLOWED_ORIGINS", "*").split(",") if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False,
                   allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["Content-Type"])

# 單一服務執行個體的簡易 IP 限流。
_request_times = defaultdict(deque)
RATE_LIMIT = int(os.getenv("RATE_LIMIT_PER_MINUTE", "20"))

class AIRequest(BaseModel):
    action: str = Field(..., min_length=2, max_length=40)
    context: Dict[str, Any] = Field(default_factory=dict)

SYSTEM_PROMPT = "你是 MY LITTLE LIFE 生活模擬遊戲的 AI 系統。使用繁體中文、溫暖可愛且自然的語氣。提供實用生活知識，不責備玩家，不自行改變遊戲資料。不得要求玩家輸入個人敏感資訊。"
NPCS = {
    "momo": {"name":"毛毛", "species":"熊熊居民", "personality":"熱情、善良、喜歡幫助別人", "style":"可愛活潑"},
    "mimi": {"name":"咪咪", "species":"貓咪居民", "personality":"有點傲嬌、喜歡甜點", "style":"俏皮可愛"},
    "anna": {"name":"安娜", "species":"人類居民", "personality":"喜歡旅行、細心、善於規劃", "style":"溫柔親切"},
    "kai": {"name":"凱", "species":"人類居民", "personality":"認真、熱愛料理、樂於分享", "style":"可靠幽默"},
    "toto": {"name":"兔兔", "species":"兔子居民", "personality":"害羞、喜歡花草", "style":"溫柔慢熟"},
}

def safe_int(value, default=0, low=0, high=100000):
    try:
        return max(low, min(high, int(value)))
    except (TypeError, ValueError):
        return default


def ask_ai(prompt: str, json_mode: bool = False):
    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_PROMPT,
        temperature=0.85,
        response_mime_type="application/json" if json_mode else "text/plain"
    )

    # 最多呼叫 3 次：第一次 + 2 次重試
    max_attempts = 3
    response = None

    for attempt in range(max_attempts):
        try:
            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
                config=config
            )
            break

        except Exception as exc:
            error_text = str(exc).upper()

            # 只針對暫時性伺服器忙碌錯誤重試
            retryable = (
                "503" in error_text
                or "UNAVAILABLE" in error_text
                or "502" in error_text
                or "504" in error_text
            )

            if not retryable or attempt == max_attempts - 1:
                raise

            wait_seconds = 2 if attempt == 0 else 5

            print(
                f"Gemini 暫時無法回應，"
                f"{wait_seconds} 秒後進行第 {attempt + 2} 次嘗試。"
            )

            time.sleep(wait_seconds)

    content = (response.text or "").strip()

    if not content:
        raise RuntimeError("AI 回傳空白內容")

    if not json_mode:
        return content

    try:
        return json.loads(content)

    except json.JSONDecodeError:
        start = content.find("{")
        end = content.rfind("}")

        if start >= 0 and end > start:
            return json.loads(content[start:end + 1])

        raise RuntimeError("AI 回傳格式不是有效 JSON")


def make_prompt(action: str, c: dict):
    
    if action == "npc_chat":
        npc = NPCS.get(
            str(c.get("npc_id", "momo")),
            NPCS["momo"]
        )

        choices = {
            "friendly": "親切地打招呼",
            "ask": "詢問最近的小鎮消息",
            "hobby": "聊聊彼此的興趣"
        }

        choice = choices.get(
            str(c.get("choice", "friendly")),
            choices["friendly"]
        )

        memory = c.get("memory", {})
        if not isinstance(memory, dict):
            memory = {}

        conversations = memory.get(
            "previous_conversations", []
        )
        gifts = memory.get("previous_gifts", [])

        if not isinstance(conversations, list):
            conversations = []

        if not isinstance(gifts, list):
            gifts = []

        memory_data = {
            "relationship_stage": str(
                memory.get("stage", "初次認識")
            )[:30],
            "interaction_count": safe_int(
                memory.get("interaction_count", 0),
                0, 0, 10000
            ),
            "days_since_last_visit": safe_int(
                memory.get("days_since_last_visit", 0),
                0, 0, 3650
            ),
            "previous_conversations": conversations[:5],
            "previous_gifts": gifts[:5]
        }

        memory_text = json.dumps(
            memory_data,
            ensure_ascii=False
        )[:2500]

        prompt = f"""
你現在要扮演生活模擬遊戲中的居民。

居民名稱：{npc['name']}
居民種類：{npc['species']}
居民個性：{npc['personality']}
說話風格：{npc['style']}

玩家名稱：{str(c.get('player_name', '小星'))[:30]}
目前好感度：{safe_int(c.get('relationship', 0), 0, 0, 100)}/100

玩家這次選擇：{choice}

以下是居民與玩家過去的互動記憶：
{memory_text}

請依照以下規則進行對話：

1. 必須符合居民自己的個性和說話風格。
2. 可以自然提起以前聊過的事情。
3. 如果玩家曾送過禮物，可以記得禮物並作出符合喜好的反應。
4. 好感度越高，語氣可以越親近，但不要突然變得過度親密。
5. 如果玩家很久沒有來，可以自然表達想念或驚喜。
6. 不要假裝發生過記憶中沒有的事情。
7. 不要每次都使用相同的開場白。
8. 不要向玩家詢問需要打字回答的問題，請使用自然的對話方式。
9. 不要直接向玩家展示內部記憶資料。
10. 請使用繁體中文，像真實遊戲居民一樣自然聊天。

請直接輸出居民說的話，最多 100 個中文字。
不要輸出分析、標題或 JSON。
"""
        return prompt, False

    if action == "generate_task":
        prompt = f"為生活模擬遊戲產生繁體中文任務。玩家等級 {safe_int(c.get('level',1),1,1,99)}、生活幣 {safe_int(c.get('money',120),120,0,100000)}、體力 {safe_int(c.get('energy',80),80,0,100)}、任務類型 {str(c.get('category','隨機'))[:30]}。輸出 JSON：{{\"title\":\"\",\"story\":\"\",\"goal\":\"\",\"steps\":[\"\",\"\",\"\"],\"knowledge\":\"\",\"reward_money\":20,\"reward_exp\":10,\"difficulty\":\"初級\"}}。獎勵金額 0 到 100，不可要求危險行為或超出玩家預算的花費。"
        return prompt, True
    if action == "life_advisor":
        prompt = f"你是遊戲生活顧問。玩家生活幣 {safe_int(c.get('money',120),120,0,100000)}，預算 {safe_int(c.get('budget',100),100,0,100000)}，計畫 {str(c.get('plans',[]))[:500]}，情況 {str(c.get('situation','想安排今天的生活'))[:500]}。輸出 JSON：{{\"analysis\":\"\",\"suggestions\":[\"\",\"\",\"\"],\"budget_plan\":{{\"necessary\":0,\"saving\":0,\"entertainment\":0}},\"warning\":\"\",\"message\":\"\"}}。支出不可超過預算，兼顧基本需求，不鼓勵衝動消費。"
        return prompt, True
    if action == "generate_event":
        prompt = f"為生活模擬遊戲創造繁體中文日常事件。地點 {str(c.get('location','中央公園'))[:60]}，玩家等級 {safe_int(c.get('level',1),1,1,99)}，事件類型 {str(c.get('event_type','隨機'))[:30]}。輸出 JSON：{{\"event_name\":\"\",\"description\":\"\",\"choices\":[{{\"text\":\"\",\"result\":\"\",\"mood_change\":5}},{{\"text\":\"\",\"result\":\"\",\"mood_change\":-2}}],\"knowledge\":\"\"}}。至少兩個安全且可繼續遊戲的選項。"
        return prompt, True
    if action == "evaluate_task":
        task = json.dumps(c.get("task", {}), ensure_ascii=False)[:2000]
        action_text = str(c.get("player_action", "完成任務"))[:500]
        prompt = f"評估玩家任務表現。任務：{task}。玩家行動：{action_text}。玩家等級：{safe_int(c.get('player_level',1),1,1,99)}。輸出 JSON：{{\"score\":85,\"passed\":true,\"strengths\":[\"\"],\"improvements\":[\"\"],\"feedback\":\"\",\"knowledge\":\"\",\"next_step\":\"\"}}。分數 0 至 100，給予溫暖且具體的生活知識回饋。"
        return prompt, True
    raise HTTPException(status_code=400, detail="不支援的 AI action")

@app.get("/health")
def health():
    return {"ok": True, "service": APP_NAME, "model": MODEL_NAME}

@app.post("/api/ai")
def ai_endpoint(payload: AIRequest, request: Request):
    ip = request.client.host if request.client else "unknown"
    now = time.time()
    q = _request_times[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="請求太頻繁，稍等一下再試試。")
    q.append(now)
    prompt, json_mode = make_prompt(payload.action, payload.context)
    try:
        data = ask_ai(prompt, json_mode=json_mode)
        if payload.action == "generate_task" and isinstance(data, dict):
            data["reward_money"] = safe_int(data.get("reward_money",20),20,0,100)
            data["reward_exp"] = safe_int(data.get("reward_exp",10),10,0,100)
        if payload.action == "evaluate_task" and isinstance(data, dict):
            data["score"] = safe_int(data.get("score",0),0,0,100)
        return {"ok": True, "action": payload.action, "data": data, "fallback": False}
    except Exception as exc:
        traceback.print_exc()
        message = str(exc)
        status = 429 if "429" in message or "RESOURCE_EXHAUSTED" in message.upper() else 503
        safe_message = "AI 使用額度暫時不足，請稍後再試。" if status == 429 else "AI 暫時無法回應，請稍後再試。"
        raise HTTPException(status_code=status, detail=safe_message)
