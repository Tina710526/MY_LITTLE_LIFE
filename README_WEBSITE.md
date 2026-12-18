# MY LITTLE LIFE｜網站前端

## 本機預覽
直接用瀏覽器開啟 `index.html` 可預覽單機遊戲。若瀏覽器限制本機資源，請在資料夾執行 `python -m http.server 8000`，再開啟 `http://localhost:8000`。

## GitHub Pages
將 `index.html`、`assets/` 放在 repository 根目錄。GitHub → Settings → Pages → Deploy from a branch → `main` / `/(root)`。

## AI 後端
網站預設 `assets/js/mll_api.js` 的 `MLL_API_BASE` 為佔位網址。部署 FastAPI 後，將它改成實際 Render URL（不含尾端斜線）。Gemini API Key 只設定在 Render 環境變數 `GEMINI_API_KEY`，絕不可放在前端。

Render 需要使用含 `server.py` 與 `requirements.txt` 的資料夾作為 Root Directory，Start Command：`uvicorn server:app --host 0.0.0.0 --port $PORT`。目前 repository 既有 Render 設定與 README 的 Root Directory 描述需在部署前核對；不要將 API Key 寫入 GitHub。

## 遊戲操作
- WASD／方向鍵：移動
- E／空白鍵：互動
- 手機：使用畫面上的方向按鈕
- 進度自動存於瀏覽器 localStorage；生活手帳可匯出／匯入 JSON。

## AI 五項功能
居民對話 `npc_chat`、AI 任務 `generate_task`、生活顧問 `life_advisor`、隨機事件 `generate_event`、任務評價 `evaluate_task`。

> 目前前端的 AI 呼叫需待後端部署並設定網址後才能在線上啟用。沒有後端時，居民對話、任務、事件與顧問會提供本機備用內容；AI 任務評價則允許領取遊戲任務獎勵。
