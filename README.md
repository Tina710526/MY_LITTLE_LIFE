# MY LITTLE LIFE｜第四階段 AI API

## 部署架構
GitHub Pages（前端） → Render（FastAPI 後端） → Gemini API

## Render 設定
- Root Directory：`mll_backend`
- Build Command：`pip install -r requirements.txt`
- Start Command：`uvicorn server:app --host 0.0.0.0 --port $PORT`
- Environment Variables：`GEMINI_API_KEY`（必填，只放後端）、`GEMINI_MODEL`（選填）、`ALLOWED_ORIGINS`（填你的 GitHub Pages 網域）、`RATE_LIMIT_PER_MINUTE`（選填，預設 20）。

## API
- `GET /health`：健康檢查
- `POST /api/ai`：呼叫 AI
- 五種 action：`npc_chat`、`generate_task`、`life_advisor`、`generate_event`、`evaluate_task`

範例：`{"action":"npc_chat","context":{"npc_id":"momo","choice":"friendly","relationship":10,"player_name":"小星"}}`

## 前端
將 `mll_api.js` 放入網站，修改 `MLL_API_BASE` 為後端網址，再載入 `<script src="assets/js/mll_api.js"></script>`。可使用 `MLL_AI.npcChat(...)`、`MLL_AI.generateTask(player)`、`MLL_AI.lifeAdvisor(context)`、`MLL_AI.randomEvent(location, level)`、`MLL_AI.evaluateTask(task, action, level)`。

目前有簡易單機 IP 限流；公開上線前仍需設定平台用量限制與監控。Colab 不適合當永久 API 主機。
