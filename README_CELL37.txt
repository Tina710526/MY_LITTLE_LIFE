MY LITTLE LIFE｜Cell 37 前端存檔整合包

資料夾內容：

data/game_state.json
    Colab 匯出的初始遊戲資料。

assets/js/game_sync.js
    網站前端資料讀取及 localStorage 存檔系統。

使用方式：

1. 將 data 資料夾上傳到 GitHub 專案根目錄。
2. 將 assets/js/game_sync.js 放到網站的 assets/js/ 資料夾。
3. 在 index.html 中，於其他遊戲程式之前載入：

   <script src="./assets/js/game_sync.js"></script>

4. 在遊戲初始化時執行：

   const result = await MLLGameSync.load();

   if (result.success) {
       console.log("玩家資料：", result.data.player);
   }

5. 更新玩家資料：

   MLLGameSync.update("player.money", 700);

6. 讀取玩家資料：

   const money = MLLGameSync.get("player.money", 0);

7. 保存遊戲：

   MLLGameSync.save();

8. 匯出玩家存檔：

   MLLGameSync.exportSave();

注意：
- 此版本使用瀏覽器 localStorage。
- 不會直接同步回 Colab。
- 不會覆蓋 Render AI API。
- 不包含 Gemini API Key。
- 請勿直接覆蓋原本的 index.html 或 game.js。