import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const root = resolve(import.meta.dirname, "..");
const constants = readFileSync(resolve(root, "src/constants/backend.ts"), "utf8");
const page = readFileSync(resolve(root, "src/views/MainLayout/components/Tampermonkey.vue"), "utf8");
const home = readFileSync(resolve(root, "src/views/MainLayout/components/Home.vue"), "utf8");
const publicUserscript = readFileSync(resolve(root, "public/install-files/dgq63136/9b7e2d0a6c4f91d3/dgq63136.user.js"), "utf8");

const installLink = "/install-files/dgq63136/9b7e2d0a6c4f91d3/dgq63136.user.js";
const greasyForkUrl =
  "https://greasyfork.org/zh-CN/scripts/511991-dgq63136-cn%E6%96%97%E9%B1%BC%E5%86%AC%E7%93%9C%E5%BC%BA%E7%83%82%E6%A2%97%E6%94%B6%E9%9B%86";
const staleInstallHosts = ["web-static-res-edge-speedtest-b1-hk.dahi.edu.eu.org"];
const staleInstallFiles = ["2026.08.11.02.user.js"];

assert.ok(constants.includes("path: '/Tampermonkey'"), "left menu should include Tampermonkey route");
assert.ok(constants.includes("text: '一键安装插件'"), "left menu label should be 一键安装插件");

assert.ok(page.includes("currentPluginVersion"), "page should expose current plugin version");
const displayedVersions = [
  ...page.matchAll(/\b(?:currentPluginVersion\s*=\s*|version:\s*)'([^']+)'/g),
].map((match) => match[1]);
assert.deepEqual(
  displayedVersions,
  ["V0.2.43", "V0.2.43", "V0.2.18", "V0.2.17", "V0.2.16", "V0.2.11", "V0.2.10", "V0.2.9", "V0.2.8", "V0.2.7", "V0.2.6", "V0.2.5", "V0.2.4", "V0.2.3", "V0.2.1", "V0.2.0", "V0.1.9", "V0.1.8", "V0.1.7", "V0.1.6", "V0.1.5", "V0.1.4", "V0.1.3", "V0.1.2", "V0.1.1", "V0.1.0", "V0.0.9", "V0.0.8", "V0.0.7", "V0.0.6", "V0.0.5", "V0.0.4", "V0.0.3", "V0.0.2", "V0.0.1"],
  "plugin versions should advance from V0.0.9 to V0.1.0 and continue to V0.2.11",
);
assert.ok(!displayedVersions.includes("V0.0.10"), "V0.0.9 should advance to V0.1.0, not V0.0.10");
for (const version of displayedVersions) {
  assert.match(version, /^V\d+\.\d+\.\d+$/, "plugin version should be uppercase V plus three numeric parts");
}
assert.doesNotMatch(
  page,
  /\b(?:currentPluginVersion\s*=\s*|version:\s*)'v(?:\d{2,4}\.)/i,
  "displayed plugin versions should not use date-style version strings",
);
assert.ok(page.includes(installLink), "page should link to packaged userscript install path");
assert.ok(page.includes(greasyForkUrl), "page should keep Greasy Fork as backup install page");
assert.ok(page.includes("一键安装插件"), "page should have a primary install button");
assert.ok(page.includes("安装油猴管理器"), "page should have Tampermonkey install entry");
assert.ok(page.includes("允许用户脚本"), "page should remind users to enable Tampermonkey user scripts");
assert.ok(page.includes("permissionSteps"), "page should include a detailed user-script permission tutorial");
assert.ok(page.includes("requiredSwitches"), "page should show the two required browser switches separately");
assert.ok(page.includes("chrome://extensions") && page.includes("edge://extensions"), "permission tutorial should include Chrome and Edge extension manager URLs");
assert.ok(page.includes("Allow user scripts"), "permission tutorial should include the English switch wording");
assert.ok(page.includes("在 InPrivate 中允许"), "permission tutorial should tell users to enable InPrivate access too");
assert.ok(page.includes("两个开关都打开"), "permission tutorial should clearly say both switches are required");
assert.ok(page.includes("详细信息") && page.includes("详情"), "permission tutorial should tell users to open extension details");
assert.ok(page.includes("两个开关都打开"), "permission tutorial should include the exact step to enable both switches");
assert.ok(page.includes("index: '5'"), "permission tutorial should include a five-step flow");
assert.ok(page.includes("安装后这样确认"), "permission tutorial should include post-install checks");
assert.ok(page.includes("聊天输入框旁能看到“厕纸”按钮"), "permission tutorial should tell users how to verify plugin startup");
assert.ok(page.includes("updateHistory"), "page should render plugin update history");
assert.ok(page.includes("更新历史"), "page should title the update history section");
assert.ok(page.includes("版本号：") && page.includes("更新时间："), "history should label version and update time");
assert.ok(page.includes("version") && page.includes("updatedAt") && page.includes("changes"), "history items should include update time, version and changes fields");
assert.match(page, /2026-08-14 23:40/, "latest update time should show year-month-day hour:minute");
assert.match(page, /updatedAt: '\d{4}-\d{2}-\d{2} \d{2}:\d{2}'/, "history update time should use YYYY-MM-DD HH:mm");
assert.ok(page.includes("弹幕一键投稿") && page.includes("本地收藏"), "history should include latest feature changes");
assert.ok(page.includes("右侧元素被裁切"), "latest history should mention the floating panel clipping fix");
assert.ok(page.includes("顶部“更新”按钮改为先检测当前插件版本"), "latest history should mention update detection dialog");
assert.ok(page.includes("只给普通聊天弹幕显示投 / +1"), "latest history should mention ordinary barrage quick action fix");
assert.ok(page.includes("把插件按钮文字“投/+1”一起发出去的问题"), "latest history should mention plus-one button text leak fix");
assert.ok(page.includes("避免影响 DouyuEx 修改播放器"), "latest history should mention DouyuEx player compatibility fix");
assert.ok(page.includes("鼠标悬停到哪条弹幕才处理哪条"), "latest history should mention hover-only barrage processing");
assert.ok(page.includes("打开直播间先只挂厕纸入口"), "latest history should mention lightweight room startup");
assert.ok(page.includes("第一次打开面板后再加载"), "latest history should mention lazy panel loading");
assert.ok(page.includes("自动检测 CDN 上的最新 .user.js 版本"), "latest history should mention CDN auto update check");
assert.ok(page.includes("本地缓存 1 小时"), "latest history should mention one-hour update check cooldown");
assert.ok(page.includes("播放器底部控制栏按钮可能点击无反应"), "latest history should mention player control click fix");
assert.ok(page.includes("非阻塞小窗口"), "latest history should mention non-blocking update dialog");
assert.ok(page.includes("油猴技术版本显示成 V2026 日期版本"), "latest history should mention visible update version fix");
assert.ok(page.includes("Greasy Fork 技术 @version 更新为 2026.08.13.01。"), "latest history should mention technical version");
assert.ok(page.includes("设置页只保留审核码输入"), "latest history should mention the review code setting fix without exposing internal endpoint details");
assert.ok(page.includes("具体拒收原因"), "latest history should mention review report rejection reason feedback");
assert.ok(page.includes("点击“审”时不再强制要求斗鱼页面必须暴露 UID"), "latest history should mention UID-less review reports");
assert.ok(page.includes("多候选或未匹配不会自动禁言"), "latest history should mention safe review fallback");
assert.ok(!page.includes("ycfg.mygamemod.com"), "install page history should not expose the internal review report domain");
assert.ok(publicUserscript.includes("// @version      2026.12.21.01"), "public userscript should use current technical version");
assert.ok(publicUserscript.includes('DISPLAY_VERSION = "V0.2.43"'), "public userscript should use current display version");
assert.ok(!publicUserscript.includes("审核者备注"), "public userscript should not expose reviewer remark input");
assert.ok(!publicUserscript.includes("reporterName"), "public userscript should not send a user-filled reviewer remark");
assert.ok(publicUserscript.includes("ycfg.mygamemod.com"), "public userscript should point review reports to the current remote admin domain");
assert.ok(publicUserscript.includes("rvw_2c6a205ebff67878f318c01092f020fca98d2e1b5b337ee0"), "public userscript should include the current fixed route code");
assert.ok(!page.includes("每帧最多处理 80 条弹幕"), "install page should not mention a fixed 80-item frame limit");
assert.ok(page.includes("@呆物麋羊"), "user-authored update history should include @呆物麋羊 signature");
assert.ok(!page.includes("@呆物麋羊 更新"), "signature should not include update wording");
assert.ok(home.includes("/Tampermonkey"), "home install links should lead to the plugin install page");
for (const staleHost of staleInstallHosts) {
  assert.ok(!page.includes(staleHost), `page should not include stale install host: ${staleHost}`);
  assert.ok(!home.includes(staleHost), `home should not include stale install host: ${staleHost}`);
}
for (const staleFile of staleInstallFiles) {
  assert.ok(!page.includes(staleFile), `page should not include stale install file: ${staleFile}`);
  assert.ok(!home.includes(staleFile), `home should not include stale install file: ${staleFile}`);
}

console.log("install page verification passed");
