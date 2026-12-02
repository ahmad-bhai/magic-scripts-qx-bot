(function () {
    var dia = document.querySelectorAll("dialog");
    if (dia.length) {
        dia.forEach(d => d.innerHTML = "");
    }

    var styleElem = document.head.appendChild(document.createElement("style"));
    styleElem.innerHTML = `
        dialog::backdrop {
            background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.94), rgba(241, 245, 249, 0.92) 45%, rgba(226, 232, 240, 0.94) 100%);
        }
        ::selection {
            background: #0C7AFA;
            color: #ffffff;
        }
        dialog {
            border: none;
            outline: none;
            margin: auto;
            padding: 0;
            background: transparent;
            max-width: 95vw;
            max-height: 95vh;
            overflow: auto;
        }
        dialog label,
        dialog input {
            position: static !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            transform: none !important;
            box-sizing: border-box !important;
        }
        .ms-dialog-shell {
            position: relative;
            width: 340px;
            max-width: 92vw;
            padding: 28px 24px;
            border-radius: 28px;
            background: radial-gradient(circle at top left, #ffffff, #f8fafc 55%, #f1f5f9 100%);
            border: 1px solid rgba(197, 79, 218, 0.28);
            box-shadow: 0 20px 50px rgba(17, 24, 39, 0.14);
            font-family: Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #111827;
            text-align: center;
            overflow: hidden;
            box-sizing: border-box;
        }
        .ms-dialog-shell * {
            box-sizing: border-box;
        }
        .ms-dialog-orb {
            position: absolute;
            width: 130px;
            height: 130px;
            border-radius: 50%;
            opacity: 0.22;
            pointer-events: none;
            z-index: 0;
        }
        .ms-dialog-orb-top {
            top: -50px;
            right: -45px;
            background: #C54FDA;
        }
        .ms-dialog-orb-bottom {
            bottom: -55px;
            left: -45px;
            background: #E120E4;
        }
        .ms-dialog-content {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            width: 100%;
        }
        .ms-brand-title {
            font-size: 1.55rem;
            font-weight: 900;
            letter-spacing: 1.2px;
            color: #111827;
            line-height: 1.25;
            width: 100%;
        }
        .ms-brand-sub {
            font-size: 0.86rem;
            font-weight: 800;
            letter-spacing: 0.5px;
            color: #C54FDA;
            line-height: 1.35;
            width: 100%;
            margin-bottom: 2px;
        }
        .ms-logo-frame {
            width: 92px;
            height: 92px;
            border-radius: 24px;
            background: #ffffff;
            border: 1px solid rgba(197, 79, 218, 0.25);
            box-shadow: 0 10px 24px rgba(197, 79, 218, 0.14);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 12px;
            margin: 4px 0;
        }
        .ms-logo-frame img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        .ms-id-row {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 10px 12px;
            border-radius: 16px;
            background: #ffffff;
            border: 1px dashed #C54FDA;
            margin: 6px 0;
        }
        .ms-id-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 0;
            flex: 1;
            text-align: left;
        }
        .ms-icon-tile {
            width: 30px;
            height: 30px;
            min-width: 30px;
            border-radius: 10px;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 16px rgba(197, 79, 218, 0.25);
        }
        .ms-icon-tile svg {
            width: 16px;
            height: 16px;
            fill: #ffffff;
            display: block;
        }
        .ms-id-text-wrap {
            display: flex;
            flex-direction: column;
            min-width: 0;
            flex: 1;
        }
        .ms-input-label {
            font-size: 0.68rem !important;
            font-weight: 800 !important;
            letter-spacing: 0.8px;
            color: #6b7280 !important;
            text-transform: uppercase;
            line-height: 1.2 !important;
            margin: 0 !important;
            width: auto !important;
        }
        .ms-id-value {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.84rem;
            font-weight: 700;
            color: #111827;
            line-height: 1.3;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ms-copy-btn {
            position: relative;
            width: 36px;
            height: 36px;
            min-width: 36px;
            border-radius: 12px;
            border: 1px solid rgba(197, 79, 218, 0.3);
            background: #ffffff;
            color: #111827;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s ease, background 0.2s ease;
            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.06);
        }
        .ms-copy-btn:hover,
        .ms-copy-btn.copied {
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            transform: translateY(-1px);
        }
        .ms-copy-btn svg {
            width: 16px;
            height: 16px;
            fill: #111827;
            display: block;
        }
        .ms-copy-btn:hover svg,
        .ms-copy-btn.copied svg {
            fill: #ffffff;
        }
        .ms-tooltip {
            position: absolute;
            bottom: calc(100% + 8px);
            left: 50%;
            transform: translateX(-50%) translateY(4px);
            background: #111827;
            color: #ffffff;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 5px 10px;
            border-radius: 10px;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.2s ease, transform 0.2s ease;
            box-shadow: 0 8px 20px rgba(17, 24, 39, 0.22);
            z-index: 30;
        }
        .ms-copy-btn.show-tooltip .ms-tooltip {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        .ms-tg-btn {
            width: 100%;
            margin-top: 6px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            text-decoration: none;
            color: #ffffff;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            padding: 13px 22px;
            border-radius: 999px;
            font-size: 0.92rem;
            font-weight: 800;
            box-shadow: 0 14px 30px rgba(197, 79, 218, 0.32);
            transition: transform 0.25s ease;
            border: none;
            cursor: pointer;
        }
        .ms-tg-btn:hover {
            transform: translateY(-2px);
        }
        .ms-run-btn {
            width: 100%;
            border: none;
            padding: 12px 18px;
            border-radius: 14px;
            font-weight: 800;
            font-size: 0.95rem;
            background: linear-gradient(135deg, #C54FDA, #E120E4);
            color: #ffffff;
            cursor: pointer;
            box-shadow: 0 12px 26px rgba(197, 79, 218, 0.3);
            transition: transform 0.25s ease;
        }
        .ms-run-btn:hover {
            transform: translateY(-2px);
        }
        .ms-field-group {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 6px;
            text-align: left;
            margin-bottom: 10px;
        }
        .ms-field-label {
            display: block !important;
            font-size: 0.78rem !important;
            font-weight: 800 !important;
            color: #374151 !important;
            letter-spacing: 0.4px;
            line-height: 1.25 !important;
            width: 100% !important;
            margin: 0 !important;
        }
        .ms-field-input {
            display: block !important;
            width: 100% !important;
            padding: 10px 12px !important;
            border: 1px solid rgba(197, 79, 218, 0.35) !important;
            border-radius: 12px !important;
            outline: none !important;
            font-size: 0.9rem !important;
            line-height: 1.3 !important;
            background: #ffffff !important;
            color: #111827 !important;
            margin: 0 0 6px 0 !important;
        }
        .ms-field-input:focus {
            border-color: #C54FDA !important;
            box-shadow: 0 0 0 3px rgba(197, 79, 218, 0.16) !important;
        }
        .ms-footer-note {
            margin-top: 6px;
            padding-top: 10px;
            width: 100%;
            border-top: 1px solid rgba(107, 114, 128, 0.18);
            font-size: 0.78rem;
            font-weight: 700;
            color: #6b7280;
        }
    `;

    function copyText(text, btn) {
        const str = String(text ?? "");
        if (!str) return;

        const showCopied = () => {
            if (!btn) return;
            btn.classList.add("show-tooltip", "copied");
            clearTimeout(btn._msCopyTimer);
            btn._msCopyTimer = setTimeout(() => {
                btn.classList.remove("show-tooltip", "copied");
            }, 1400);
        };

        const runFallback = () => {
            const ta = document.createElement("textarea");
            ta.value = str;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.top = "0";
            ta.style.left = "0";
            ta.style.width = "2px";
            ta.style.height = "2px";
            ta.style.opacity = "0.01";
            const parentContainer = (btn && btn.closest("dialog")) || document.body;
            parentContainer.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand("copy");
            } catch (_) {}
            parentContainer.removeChild(ta);
            showCopied();
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(str).then(showCopied).catch(runFallback);
        } else {
            runFallback();
        }
    }

    window.copyText = copyText;

    var loader = document.createElement("dialog");
    document.body.appendChild(loader);
    loader.innerHTML = `
        <div class="ms-dialog-shell" style="padding:22px 26px;width:auto;min-width:220px;">
            <div class="ms-dialog-orb ms-dialog-orb-top"></div>
            <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
            <div class="ms-dialog-content" style="gap:6px;">
                <div style="font-weight:800;font-size:0.95rem;color:#111827;letter-spacing:0.6px;">PLEASE WAIT...</div>
            </div>
        </div>
    `;

    function showLoader() {
        loader.showModal();
        setTimeout(() => hideLoader(), 8000);
    }

    var hideLoader = () => loader.close();
    showLoader();

    function updateBattery(val) {
        val = Math.max(0, Math.min(100, Number(val) || 0));
        const levelEl = document.querySelector(".level");
        const percentEl = document.querySelector(".percent");
        if (levelEl) {
            levelEl.style.width = val + "%";
            levelEl.style.background = val < 20 ? "#ff3b30" : "#000";
            if (val >= 96) {
                levelEl.style.borderRadius = "3px";
            } else {
                levelEl.style.borderRadius = "3px 0 0 3px";
            }
        }
        if (percentEl) {
            percentEl.textContent = val;
        }
    }

    function recalculateStats() {
        var turnoverAllEl = document.querySelector(".turnover__all");
        var bonusEl = document.querySelector(".bonus");
        var depositEl = document.querySelector(".deposit");
        var turnoverClearEl = document.querySelector(".turnover__clear");
        var volEl = document.querySelector(".vol");

        if (!turnoverAllEl || !bonusEl || !depositEl || !turnoverClearEl || !volEl) return;

        var turnoverAll = parseFloat(turnoverAllEl.innerHTML.replace("$ ", "").replaceAll(",", ""));
        var bonus = parseFloat(bonusEl.innerHTML.replace("$ ", "").replaceAll(",", ""));
        var deposit = parseFloat(depositEl.innerHTML.replace("$ ", "").replaceAll(",", ""));

        if (isNaN(turnoverAll) || isNaN(bonus) || isNaN(deposit) || deposit === 0) return;

        var clearVal = turnoverAll / (1 + bonus / deposit);
        var formattedClear = clearVal.toLocaleString("en", {
            useGrouping: true,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        var formattedVol = ((clearVal * 5) / 100).toLocaleString("en", {
            useGrouping: true,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        turnoverClearEl.innerHTML = "$ " + formattedClear;
        volEl.innerHTML = "$ " + formattedVol;
    }

    function initUnlockedScreen(customTime) {
        var boxEl = document.querySelector("#box");
        var btnEl = document.querySelector(".btn");
        var batInpEl = document.querySelector(".bat_inp");
        var batLabelEl = document.querySelector(".bat_label");

        if (boxEl) boxEl.style.display = "block";
        if (btnEl) btnEl.style.display = "flex";
        if (batInpEl) batInpEl.style.display = "block";
        if (batLabelEl) batLabelEl.style.display = "block";

        document.body.contentEditable = true;

        if (btnEl && !btnEl._msBound) {
            btnEl._msBound = true;
            btnEl.addEventListener("click", () => {
                document.body.contentEditable = false;
                html2canvas(document.querySelector("#box")).then(canvas => {
                    let a = document.createElement("a");
                    a.download = `SS-${Date.now()}.png`;
                    a.href = canvas.toDataURL("image/png");
                    a.click();
                });
            });
        }

        var nowTime = new Date().toLocaleTimeString("en", { timeStyle: "short" });
        var activeTime = (customTime && customTime.trim()) ? customTime.trim() : nowTime;

        var mainTimeEl = document.querySelector(".main__time");
        var checkIdTimeEl = document.querySelector(".check__id__time");
        var resultIdTimeEl = document.querySelector(".result__id__time");

        if (mainTimeEl) mainTimeEl.innerHTML = activeTime.replace(/ PM| AM/gi, "");
        if (checkIdTimeEl) checkIdTimeEl.innerHTML = activeTime;
        if (resultIdTimeEl) resultIdTimeEl.innerHTML = activeTime;

        recalculateStats();

        if (batInpEl) {
            updateBattery(Number(batInpEl.value));
            batInpEl.addEventListener("input", () => {
                updateBattery(Number(batInpEl.value));
            });
            batInpEl.onchange = () => {
                updateBattery(Number(batInpEl.value));
            };
        }

        var turnoverAllEl = document.querySelector(".turnover__all");
        var depositEl = document.querySelector(".deposit");
        var bonusEl = document.querySelector(".bonus");

        [turnoverAllEl, depositEl, bonusEl].forEach(target => {
            if (target && !target._msObserved) {
                target._msObserved = true;
                new MutationObserver(() => recalculateStats()).observe(target, {
                    attributes: true,
                    childList: true,
                    subtree: true,
                    characterData: true
                });
            }
        });
    }

    function openUnlockedDialog() {
        var defaultTime = new Date().toLocaleTimeString("en", { timeStyle: "short" });
        var batInpEl = document.querySelector(".bat_inp");
        var defaultBat = batInpEl ? batInpEl.value : "90";

        var html = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">QX PARTNER BOT</div>
                    <div class="ms-brand-sub">( 🤗 QX PARTNER BOT 🤗 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='http://luvscripts.com/logo.svg';">
                    </div>
                    <div style="color:#6b7280;font-size:0.84rem;font-weight:600;margin-bottom:4px;">Configure the settings below.</div>
                    <div class="ms-field-group">
                        <label for="ms_qx_time_inp" class="ms-field-label">TIME</label>
                        <input id="ms_qx_time_inp" type="text" value="${defaultTime}" placeholder="Enter time" class="ms-field-input">
                        <label for="ms_qx_bat_inp" class="ms-field-label">BATTERY (%)</label>
                        <input id="ms_qx_bat_inp" type="number" min="0" max="100" value="${defaultBat}" placeholder="0 - 100" class="ms-field-input">
                    </div>
                    <button type="button" class="ms-run-btn">RUN MAGIC 🪄</button>
                    <div class="ms-footer-note">🚀 @Magic_Scripts</div>
                </div>
            </div>
        `;

        var myDialog = document.createElement("dialog");
        document.body.appendChild(myDialog);
        myDialog.innerHTML = html;
        myDialog.showModal();

        const timeInp = myDialog.querySelector("#ms_qx_time_inp");
        const batModalInp = myDialog.querySelector("#ms_qx_bat_inp");
        const runBtn = myDialog.querySelector(".ms-run-btn");

        if (timeInp) timeInp.blur();
        if (batModalInp) batModalInp.blur();

        const triggerRun = () => {
            var chosenTime = timeInp ? timeInp.value : defaultTime;
            var chosenBat = batModalInp ? batModalInp.value : defaultBat;
            if (batInpEl) batInpEl.value = chosenBat;
            myDialog.close();
            initUnlockedScreen(chosenTime);
            updateBattery(Number(chosenBat));
        };

        [timeInp, batModalInp].forEach(inp => {
            if (!inp) return;
            inp.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.keyCode === 13) {
                    e.preventDefault();
                    e.stopPropagation();
                    triggerRun();
                }
            });
        });

        if (runBtn) {
            runBtn.addEventListener("click", (e) => {
                e.preventDefault();
                triggerRun();
            });
        }
    }

    const crypto = localStorage.getItem("ahmad_script_uid");
    if (crypto) {
        fetch(`https://ms-api-pro.vercel.app/f?id=${crypto}`)
            .then(res => res.text())
            .then(data => {
                hideLoader();
                if (data.trim() === "F") {
                    openUnlockedDialog();
                } else {
                    SETITEM(crypto);
                }
            })
            .catch(() => {
                hideLoader();
                SETITEM(crypto);
            });
    } else {
        let cid = self.crypto.getRandomValues(new BigUint64Array(1))[0];
        localStorage.setItem("ahmad_script_uid", cid);
        SETITEM(cid);
        hideLoader();
    }

    function SETITEM(cid) {
        const uid = String(cid ?? "");
        var myDialog = document.createElement("dialog");
        document.body.appendChild(myDialog);
        myDialog.innerHTML = `
            <div class="ms-dialog-shell">
                <div class="ms-dialog-orb ms-dialog-orb-top"></div>
                <div class="ms-dialog-orb ms-dialog-orb-bottom"></div>
                <div class="ms-dialog-content">
                    <div class="ms-brand-title">QX PARTNER BOT</div>
                    <div class="ms-brand-sub">( 🔒 QX PARTNER BOT 🔒 )</div>
                    <div class="ms-logo-frame">
                        <img src="https://magic-scripts-official.vercel.app/logo.svg" alt="Magic Scripts Logo" onerror="this.onerror=null;this.src='http://luvscripts.com/logo.svg';">
                    </div>
                    <div class="badge field ms-id-row">
                        <div class="ms-id-meta">
                            <span class="icon-tile ms-icon-tile">
                                <svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5l-9-4Zm0 10.99h7c-.5 4.1-3.3 7.8-7 8.9V12H5V6.3l7-3.1v8.79Z"/></svg>
                            </span>
                            <div class="ms-id-text-wrap">
                                <span class="input_label ms-input-label">ID</span>
                                <div class="value ms-id-value" id="vid">${uid}</div>
                            </div>
                        </div>
                        <button type="button" class="copy-btn ms-copy-btn" aria-label="Copy ID">
                            <svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v16h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /></svg>
                            <span class="tooltip ms-tooltip">Copied ✓</span>
                        </button>
                    </div>
                    <a href="https://t.me/Magic_Scripts" target="_blank" rel="noopener noreferrer" class="ms-tg-btn">
                        🚀 Telegram @Magic_Scripts
                    </a>
                </div>
            </div>
        `;
        myDialog.showModal();

        const copyBtn = myDialog.querySelector(".copy-btn");
        if (copyBtn) {
            copyBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                copyText(uid, copyBtn);
            });
        }
    }
})();
