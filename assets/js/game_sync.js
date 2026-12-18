
/* ==========================================================
   MY LITTLE LIFE｜前端遊戲資料與存檔系統
   ========================================================== */

const MLL_SAVE_KEY = "MY_LITTLE_LIFE_SAVE_V1";
const MLL_DATA_URL = "./data/game_state.json";

const MLLGameSync = {

    // 目前載入的遊戲資料
    data: null,

    // ------------------------------------------------------
    // 讀取瀏覽器存檔
    // ------------------------------------------------------

    readLocalSave() {
        try {
            const raw = localStorage.getItem(MLL_SAVE_KEY);

            if (!raw) return null;

            return JSON.parse(raw);

        } catch (error) {
            console.error("讀取本機存檔失敗：", error);
            return null;
        }
    },

    // ------------------------------------------------------
    // 保存遊戲進度
    // ------------------------------------------------------

    save(data = this.data) {
        if (!data || typeof data !== "object") {
            console.error("無法保存：遊戲資料不存在。");
            return false;
        }

        try {
            data.meta = data.meta || {};
            data.meta.last_saved_at = new Date().toISOString();

            localStorage.setItem(
                MLL_SAVE_KEY,
                JSON.stringify(data)
            );

            this.data = data;

            console.log("💾 MY LITTLE LIFE 存檔成功！");
            return true;

        } catch (error) {
            console.error("存檔失敗：", error);
            return false;
        }
    },

    // ------------------------------------------------------
    // 載入遊戲
    // 優先使用玩家已有的本機存檔
    // 第一次遊玩才讀取 GitHub Pages JSON
    // ------------------------------------------------------

    async load() {

        const savedData = this.readLocalSave();

        if (savedData) {
            this.data = savedData;

            console.log("🌷 已讀取玩家本機存檔。");

            return {
                success: true,
                source: "localStorage",
                data: this.data
            };
        }

        try {

            const response = await fetch(MLL_DATA_URL, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(
                    "遊戲初始資料讀取失敗：" + response.status
                );
            }

            const initialData = await response.json();

            this.data = initialData;

            // 第一次啟動時建立本機存檔
            this.save(initialData);

            console.log("✨ 已載入新的遊戲資料。");

            return {
                success: true,
                source: "initial_json",
                data: this.data
            };

        } catch (error) {

            console.error("載入遊戲失敗：", error);

            return {
                success: false,
                source: null,
                data: null,
                error: error.message
            };
        }
    },

    // ------------------------------------------------------
    // 更新指定資料
    // ------------------------------------------------------

    update(path, value) {

        if (!this.data) {
            console.error("請先執行 MLLGameSync.load()");
            return false;
        }

        const keys = path.split(".");
        let target = this.data;

        for (let i = 0; i < keys.length - 1; i++) {

            const key = keys[i];

            if (
                !target[key] ||
                typeof target[key] !== "object"
            ) {
                target[key] = {};
            }

            target = target[key];
        }

        target[keys[keys.length - 1]] = value;

        return this.save();
    },

    // ------------------------------------------------------
    // 取得指定資料
    // ------------------------------------------------------

    get(path, fallback = null) {

        if (!this.data) return fallback;

        const keys = path.split(".");
        let result = this.data;

        for (const key of keys) {

            if (
                result === null ||
                result === undefined ||
                !Object.prototype.hasOwnProperty.call(result, key)
            ) {
                return fallback;
            }

            result = result[key];
        }

        return result;
    },

    // ------------------------------------------------------
    // 匯出玩家存檔 JSON
    // ------------------------------------------------------

    exportSave() {

        if (!this.data) {
            console.error("沒有可以匯出的遊戲資料。");
            return false;
        }

        const blob = new Blob(
            [JSON.stringify(this.data, null, 2)],
            { type: "application/json;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "MY_LITTLE_LIFE_SAVE.json";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        return true;
    },

    // ------------------------------------------------------
    // 檢查存檔狀態
    // ------------------------------------------------------

    getSaveStatus() {

        const saved = this.readLocalSave();

        return {
            exists: !!saved,
            player: saved?.player?.name || null,
            level: saved?.player?.level || 1,
            savedAt: saved?.meta?.last_saved_at || null
        };
    },

    // ------------------------------------------------------
    // 開始新遊戲
    // 注意：會覆蓋目前瀏覽器存檔
    // ------------------------------------------------------

    async newGame() {

        const response = await fetch(MLL_DATA_URL, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("無法取得初始遊戲資料。");
        }

        const initialData = await response.json();

        this.data = initialData;
        this.save();

        return this.data;
    }
};


// ----------------------------------------------------------
// 提供給其他遊戲程式使用
// ----------------------------------------------------------

window.MLLGameSync = MLLGameSync;

console.log("🌷 MY LITTLE LIFE 存檔系統已準備完成！");
