<template>
    <div class="install-page">
        <section v-if="!installUnlocked" class="card install-gate">
            <p class="eyebrow">63136 弹幕插件</p>
            <h1>一键安装插件</h1>
            <p class="gate-desc">输入正确答案后继续访问安装教程、安装按钮和更新历史。</p>
            <form class="gate-form" @submit.prevent="unlockInstallPage">
                <label for="install-gate-answer">冬瓜强意难平的数字</label>
                <div class="gate-input-row">
                    <input
                        id="install-gate-answer"
                        v-model.trim="installGateAnswer"
                        inputmode="numeric"
                        autocomplete="off"
                        placeholder="请输入答案"
                    />
                    <button type="submit">进入</button>
                </div>
                <p v-if="installGateError" class="gate-error">{{ installGateError }}</p>
            </form>
        </section>

        <template v-else>
        <section class="card install-hero">
            <div>
                <p class="eyebrow">63136 弹幕插件</p>
                <h1>一键安装插件</h1>
                <p class="hero-desc">
                    安装后打开斗鱼直播间，输入框旁会出现“厕纸”按钮，可以搜索、发送、投稿和收藏 63136 烂梗弹幕。
                </p>
                <div class="version-row">
                    <span>当前插件版本号</span>
                    <strong>{{ currentPluginVersion }}</strong>
                    <em>更新时间：{{ currentPluginUpdatedAt }}</em>
                </div>
            </div>
            <div class="hero-actions">
                <a class="primary-action" :href="userscriptInstallUrl" target="_blank" rel="noopener noreferrer">
                    一键安装插件
                </a>
                <a class="secondary-action" :href="tampermonkeyUrl" target="_blank" rel="noopener noreferrer">
                    安装油猴管理器
                </a>
                <a class="text-action" :href="greasyForkUrl" target="_blank" rel="noopener noreferrer">
                    打开 Greasy Fork 备用页
                </a>
            </div>
        </section>

        <section class="card permission-tip">
            <div class="tip-badge">重要提醒</div>
            <div>
                <h2>装完油猴后，把两个权限开关都打开</h2>
                <p>
                    有些浏览器里即使已经装好 Tampermonkey，如果扩展详情里的权限开关没开，插件还是不会运行。
                    先打开下面两个开关，再点上面的“一键安装插件”。
                </p>
                <div class="switch-list">
                    <div v-for="item in requiredSwitches" :key="item.name" class="switch-item">
                        <span></span>
                        <div>
                            <strong>{{ item.name }}</strong>
                            <p>{{ item.desc }}</p>
                        </div>
                    </div>
                </div>
                <div class="permission-guide">
                    <div v-for="step in permissionSteps" :key="step.title" class="permission-step">
                        <span>{{ step.index }}</span>
                        <div>
                            <h3>{{ step.title }}</h3>
                            <p>{{ step.desc }}</p>
                        </div>
                    </div>
                </div>
                <div class="permission-checks">
                    <strong>安装后这样确认：</strong>
                    <ul>
                        <li v-for="item in permissionChecks" :key="item">{{ item }}</li>
                    </ul>
                </div>
            </div>
        </section>

        <section class="card quick-guide">
            <h2>安装顺序</h2>
            <div class="steps">
                <div v-for="step in installSteps" :key="step.title" class="step-item">
                    <span>{{ step.index }}</span>
                    <div>
                        <h3>{{ step.title }}</h3>
                        <p>{{ step.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="card history-card">
            <div class="section-heading">
                <h2>更新历史</h2>
                <p>按插件和网站可见版本整理，方便判断要不要更新。</p>
            </div>
            <div class="history-timeline">
                <article v-for="item in updateHistory" :key="item.version" class="history-timeline-item">
                    <div class="history-timeline-date">更新时间：{{ item.updatedAt }}</div>
                    <div class="history-timeline-body">
                        <h3>版本号：{{ item.version }}</h3>
                        <ul>
                            <li v-for="change in item.changes" :key="change">{{ change }}</li>
                        </ul>
                    </div>
                </article>
            </div>
        </section>
        </template>
    </div>
</template>

<script setup>
import { ref } from 'vue';

// Keep the deployed install-page bundle cache-busted after a rollback.
const INSTALL_GATE_STORAGE_KEY = 'DGQ63136_INSTALL_PAGE_UNLOCKED_V1';
const INSTALL_GATE_ANSWER = '70';
const installUnlocked = ref(sessionStorage.getItem(INSTALL_GATE_STORAGE_KEY) === '1');
const installGateAnswer = ref('');
const installGateError = ref('');
const currentPluginVersion = 'V0.2.43';
const currentPluginUpdatedAt = '2026-12-21 00:00';
const userscriptInstallUrl = '/install-files/dgq63136/9b7e2d0a6c4f91d3/dgq63136.user.js?v=2026122101';
const tampermonkeyUrl = 'https://www.tampermonkey.net/';
const greasyForkUrl =
    'https://greasyfork.org/zh-CN/scripts/511991-dgq63136-cn%E6%96%97%E9%B1%BC%E5%86%AC%E7%93%9C%E5%BC%BA%E7%83%82%E6%A2%97%E6%94%B6%E9%9B%86';

const unlockInstallPage = () => {
    if (installGateAnswer.value === INSTALL_GATE_ANSWER) {
        sessionStorage.setItem(INSTALL_GATE_STORAGE_KEY, '1');
        installUnlocked.value = true;
        installGateError.value = '';
        return;
    }
    installGateError.value = '答案不对，再想想。';
};

const installSteps = [
    {
        index: '1',
        title: '先安装油猴管理器',
        desc: '如果浏览器已经装过 Tampermonkey，可以直接跳到下一步；记得先按上方教程把两个权限开关打开。',
    },
    {
        index: '2',
        title: '点击一键安装插件',
        desc: '浏览器会打开 .user.js 安装页，在油猴确认页点击安装即可。',
    },
    {
        index: '3',
        title: '回到斗鱼直播间验证',
        desc: '打开斗鱼直播间，输入框旁出现“厕纸”按钮就说明安装成功。',
    },
];

const requiredSwitches = [
    {
        name: '允许用户脚本 / Allow user scripts',
        desc: '不开这个，Tampermonkey 可能无法运行自己安装的脚本。',
    },
    {
        name: '在 InPrivate 中允许',
        desc: '不开这个，部分浏览器或隐私窗口里插件不会生效。',
    },
];

const permissionSteps = [
    {
        index: '1',
        title: '进入扩展管理页',
        desc: 'Edge 在地址栏输入 edge://extensions；Chrome 在地址栏输入 chrome://extensions，然后按回车。',
    },
    {
        index: '2',
        title: '找到油猴扩展',
        desc: '在扩展列表里找到 Tampermonkey，先确认右侧总开关是开启状态。',
    },
    {
        index: '3',
        title: '进入详细信息',
        desc: '点击 Tampermonkey 卡片上的“详细信息”或“详情”，进入扩展详情页面。',
    },
    {
        index: '4',
        title: '两个开关都打开',
        desc: '在详情页往下找，把“允许用户脚本 / Allow user scripts”和“在 InPrivate 中允许”都打开。',
    },
    {
        index: '5',
        title: '回到本页安装插件',
        desc: '开关打开后，再点击“一键安装插件”，油猴安装页出现后点安装或更新。',
    },
];

const permissionChecks = [
    '打开斗鱼直播间，聊天输入框旁能看到“厕纸”按钮。',
    '点开“厕纸”能看到搜索、分类、热榜、最近、收藏、设置。',
    '如果仍然没有显示，刷新斗鱼直播间，或回到扩展管理页确认 Tampermonkey、“允许用户脚本 / Allow user scripts”和“在 InPrivate 中允许”都已开启。',
];

const updateHistory = [
    {
        version: 'V0.2.43',
        updatedAt: '2026-12-21 00:00',
        changes: ['优化弹幕复读内容识别，避免带入身份信息。'],
    },
    {
        version: 'V0.2.18',
        updatedAt: '2026-08-17 19:22',
        changes: [
            '优化播放器区域提示显示体验。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.17',
        updatedAt: '2026-08-17 19:13',
        changes: [
            '新增播放器同步时间入口。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.16',
        updatedAt: '2026-08-15 21:29',
        changes: [
            '优化弹幕操作入口的稳定性。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.11',
        updatedAt: '2026-08-14 23:40',
        changes: [
            '点击“审”时不再强制要求斗鱼页面必须暴露 UID。',
            '没有 UID 但能识别昵称、弹幕和房间号时，仍会上报给房管管理器，由服务器匹配真实弹幕后再决定是否进入待审。',
            '多候选或未匹配不会自动禁言。',
            'Greasy Fork 技术 @version 更新为 2026.08.15.03。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.10',
        updatedAt: '2026-08-14 22:50',
        changes: [
            '弹幕审按钮继续扩大 UID 识别范围，优先从祖先节点和更多 data 属性里找用户标识。',
            '如果当前弹幕 DOM 真的没暴露 UID，仍会保留原提示，避免误审。',
            'Greasy Fork 技术 @version 更新为 2026.08.14.03。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.9',
        updatedAt: '2026-08-14 22:20',
        changes: [
            '弹幕列表和详情浮层的“投 / +1 / 审”改为更早挂载，减少第一次点击没反应的问题。',
            '打开详情浮层时立即补齐按钮，不再等定时扫描。',
            'Greasy Fork 技术 @version 更新为 2026.08.14.02。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.8',
        updatedAt: '2026-08-14 15:57',
        changes: [
            '审上报失败时显示房管管理器返回的具体拒收原因，方便定位审核码不存在、房间不在白名单或 UID 缺失。',
            'Greasy Fork 技术 @version 更新为 2026.08.14.01。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.7',
        updatedAt: '2026-08-13 20:55',
        changes: [
            '设置页只保留审核码输入，审核员备注改由房管弹幕管理器生成审核码时配置。',
            'Greasy Fork 技术 @version 更新为 2026.08.13.08。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.6',
        updatedAt: '2026-08-13 20:20',
        changes: [
            '优化房管审核功能接入，提升审核上报稳定性。',
            '设置页保留审核码绑定入口，用户填写后即可使用“审”按钮。',
            '优化审核来源识别，方便房管管理器区分不同审核员。',
            'Greasy Fork 技术 @version 更新为 2026.08.13.07。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.5',
        updatedAt: '2026-08-13 19:05',
        changes: [
            '设置页新增审核码绑定入口。',
            '审核码保存后支持清除，使用流程更清晰。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.4',
        updatedAt: '2026-08-13 18:50',
        changes: [
            '新增房管弹幕管理器审核功能接入准备。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.3',
        updatedAt: '2026-08-13 18:30',
        changes: [
            '优化审核功能设置项，减少用户填写步骤。',
            '清理旧版审核设置兼容逻辑。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.2.1',
        updatedAt: '2026-08-13 09:46',
        changes: [
            '修复更新检测弹窗把油猴技术版本显示成 V2026 日期版本的问题。',
            '切换cdn源',
            '@瓜瓜的御用攻城狮',
        ],
    },
    {
        version: 'V0.2.0',
        updatedAt: '2026-08-13 00:33',
        changes: [
            '修复更新检测弹窗把油猴技术版本显示成 V2026 日期版本的问题。',
            '更新检测继续使用油猴 @version 判断是否需要升级，弹窗和顶部提示优先显示用户可见版本号。',
            'Greasy Fork 技术 @version 更新为 2026.08.13.01。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.9',
        updatedAt: '2026-08-12 23:35',
        changes: [
            '修复打开插件更新提示后，斗鱼播放器底部控制栏按钮可能点击无反应的问题。',
            '更新提示改为非阻塞小窗口，不再用全屏遮罩拦住播放器弹幕开关、清晰度和全屏按钮。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.13。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.8',
        updatedAt: '2026-08-12 22:55',
        changes: [
            '旧版用户打开插件浮窗时，会自动检测 CDN 上的最新 .user.js 版本。',
            '检测到新版本会直接弹出更新提示窗口，点击更新即可安装 CDN 最新文件。',
            '自动检测结果本地缓存 1 小时，反复打开和关闭浮窗不会重复消耗 CDN 流量。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.12。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.7',
        updatedAt: '2026-08-12 18:45',
        changes: [
            '优化进入斗鱼直播间时的启动性能，打开直播间先只挂厕纸入口。',
            '完整浮窗、分类接口、更新检测和在线统计延后到用户第一次打开面板后再加载。',
            '减少工具栏查找时的深度 DOM 扫描，避免和斗鱼播放器首屏加载抢资源。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.11。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.6',
        updatedAt: '2026-08-12 18:10',
        changes: [
            '撤回弹幕列表按批次处理的方案，改为鼠标悬停到哪条弹幕才处理哪条。',
            '详情浮层继续按 DouyuEx 的方式定点监听斗鱼弹幕详情容器，浮层出现后再补投 / +1。',
            '减少插件平时对浏览器性能的占用，避免影响斗鱼页面和其他插件。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.10。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.5',
        updatedAt: '2026-08-12 17:30',
        changes: [
            '学习 DouyuEx 的弹幕详情浮层处理方式，详情区域单独监听，让投 / +1 更快出现。',
            '弹幕列表改为优先处理新增节点，不再在每次页面变化时反复扫描整段列表。',
            '限制弹幕监听范围，降低浏览器性能占用。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.09。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.4',
        updatedAt: '2026-08-12 04:45',
        changes: [
            '缩小弹幕增强监听范围，只监听弹幕列表和弹幕详情区域，避免影响 DouyuEx 修改播放器。',
            '列表快捷按钮样式改为插件自有选择器，减少和斗鱼/DouyuEx 页面样式冲突。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.08。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.3',
        updatedAt: '2026-08-12 04:20',
        changes: [
            '修复点击斗鱼弹幕列表 +1 时，把插件按钮文字“投/+1”一起发出去的问题。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.07。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.2',
        updatedAt: '2026-08-12 03:45',
        changes: [
            '修复斗鱼弹幕列表快捷按钮显示位置，只给普通聊天弹幕显示投 / +1。',
            '公告、欢迎提示、直播间规则、看点卡片等非普通弹幕不再显示投 / +1。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.06。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.1',
        updatedAt: '2026-08-12 03:35',
        changes: [
            '顶部“更新”按钮改为先检测当前插件版本，再弹出提示小窗口。',
            '检测到新版本时才可以点击“更新”，没有新版本时更新按钮不可点击。',
            '提示小窗口保留“访问”按钮，可以直接打开插件网站。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.05。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.1.0',
        updatedAt: '2026-08-12 03:05',
        changes: [
            '按版本规则从 V0.0.9 进位到 V0.1.0。',
            '热榜弹幕已经来自弹幕库，移除热榜里的投稿按钮，只保留发送和收藏。',
            '插件内点击复制或发送成功后，会调用网站现有计数接口，方便后端热门统计使用。',
            '设置里的布局模式改为标准 / 紧凑按钮，避免原生下拉显示不完整。',
            '恢复斗鱼弹幕列表每条弹幕后面的投 / +1 快捷按钮。',
            '修复插件浮窗在窄屏下快捷标签、筛选按钮等右侧元素被裁切的问题。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.04。',
            '@呆物麋羊',
        ],
    },
    {
        version: 'V0.0.9',
        updatedAt: '2026-08-12 01:46',
        changes: [
            '重排插件浮窗首屏，顶部直接显示 63136 弹幕库和 V0.0.9 版本号。',
            '搜索 / 分类 / 热榜 / 最近 / 收藏 / 设置入口前置，快捷标签、随机和查看及投稿分类更明显。',
            'Greasy Fork 技术 @version 更新为 2026.08.12.02。',
        ],
    },
    {
        version: 'V0.0.8',
        updatedAt: '2026-08-12 00:43',
        changes: [
            '兼容 Greasy Fork 线上旧日期版本，脚本内部 @version 改为 2026.08.12.01，避免再次出现版本号未增加提示。',
            '插件面板和网站安装页继续显示用户版本 V0.0.8。',
        ],
    },
    {
        version: 'V0.0.7',
        updatedAt: '2026-08-12 00:00',
        changes: [
            '递增 Greasy Fork 脚本版本号到 0.0.7，解决代码变更后 @version 未增加导致用户无法自动更新的问题。',
            '同步插件面板显示版本为 V0.0.7。',
        ],
    },
    {
        version: 'V0.0.6',
        updatedAt: '2026-08-11 23:21',
        changes: [
            '完成浮窗效率改造，新增搜索、分类、热榜、最近、收藏、设置六个入口。',
            '新增最近使用、分类排序参数、随机来一条、快捷标签、热度详情、收藏分类筛选、发送前确认、快捷键和紧凑模式。',
            '更新提示改为显示当前版本、最新版本和更新内容卡片。',
        ],
    },
    {
        version: 'V0.0.5',
        updatedAt: '2026-08-11 21:11',
        changes: [
            '分类浏览列表显示接口返回的投稿时间，热梗列表显示接口返回的热门时间。',
            '时间统一展示为年-月-日 时:分，方便判断弹幕更新时间。',
        ],
    },
    {
        version: 'V0.0.4',
        updatedAt: '2026-08-11 21:03',
        changes: [
            '把面板“投稿分类”改为“查看及投稿分类”。',
            '选择分类后可以直接分页查看该分类弹幕，每页显示 5 条。',
        ],
    },
    {
        version: 'V0.0.3',
        updatedAt: '2026-08-11 20:36',
        changes: [
            '新增热门弹幕折叠入口。',
            '支持查看 24 小时热门和 7 天热门弹幕。',
        ],
    },
    {
        version: 'V0.0.2',
        updatedAt: '2026-08-11 18:19',
        changes: [
            '投稿分类改为插件内部菜单。',
            '旧默认分类自动迁移为“喷冬瓜强”，并优化弹幕增强监听。',
        ],
    },
    {
        version: 'V0.0.1',
        updatedAt: '2026-08-11 16:59',
        changes: [
            '新增弹幕一键投稿，斗鱼弹幕旁和搜索结果里都可以投稿到 63136。',
            '新增本地收藏，喜欢的弹幕可保存到当前浏览器油猴数据里。',
            '新增插件更新提示，远端版本更新时在插件面板顶部提醒。',
            '修复更新跳转地址双 https 问题。',
        ],
    },
];
</script>

<style scoped>
.install-page {
    display: grid;
    gap: 14px;
}

.install-gate {
    display: grid;
    justify-items: center;
    align-content: center;
    min-height: 420px;
    text-align: center;
}

.gate-desc {
    margin-top: 10px;
    color: #555;
    font-size: 15px;
}

.gate-form {
    display: grid;
    gap: 10px;
    width: min(420px, 100%);
    margin-top: 22px;
}

.gate-form label {
    color: #222;
    font-weight: 700;
}

.gate-input-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 92px;
    gap: 10px;
}

.gate-input-row input {
    min-height: 42px;
    border: 1px solid #cfd8e3;
    border-radius: 5px;
    padding: 0 12px;
    font-size: 16px;
    outline: none;
}

.gate-input-row input:focus {
    border-color: #1976d2;
    box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.12);
}

.gate-input-row button {
    min-height: 42px;
    border: 0;
    border-radius: 5px;
    color: #fff;
    background: #1976d2;
    font-weight: 700;
    cursor: pointer;
}

.gate-error {
    color: #d93025;
    font-size: 13px;
}



.install-hero {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 18px;
}

.permission-tip {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 14px;
    align-items: start;
    border-left: 4px solid #1976d2;
}

.permission-guide {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
    margin-top: 14px;
}

.switch-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-top: 12px;
}

.switch-item {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr);
    gap: 10px;
    align-items: center;
    min-height: 74px;
    border: 1px solid #d7eadc;
    border-radius: 6px;
    padding: 10px 12px;
    background: #f7fff9;
}

.switch-item span {
    position: relative;
    width: 34px;
    height: 20px;
    border-radius: 999px;
    background: #36b36b;
}

.switch-item span::after {
    content: "";
    position: absolute;
    top: 3px;
    right: 3px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
}

.switch-item strong {
    display: block;
    color: #1f7a42;
    font-size: 14px;
}

.permission-step {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 9px;
    min-height: 112px;
    border: 1px solid #dcecff;
    border-radius: 6px;
    padding: 10px;
    background: #f7fbff;
}

.permission-step span {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #e8f2ff;
    color: #125ea8;
    font-weight: 800;
}

.permission-checks {
    margin-top: 12px;
    border-radius: 6px;
    padding: 10px 12px;
    background: #fffaf0;
    color: #4b3a12;
}

.permission-checks strong {
    display: block;
    margin-bottom: 6px;
}

.permission-checks ul {
    margin: 0;
    padding-left: 18px;
    line-height: 1.6;
}

.tip-badge {
    width: fit-content;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(25, 118, 210, 0.1);
    color: #1976d2;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}

.eyebrow {
    color: #1976d2;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 8px;
}

h1,
h2,
h3,
p {
    margin: 0;
}

h1 {
    color: #111;
    font-size: 32px;
    line-height: 1.2;
}

h2 {
    color: #111;
    font-size: 22px;
    line-height: 1.25;
}

h3 {
    color: #111;
    font-size: 15px;
    line-height: 1.3;
}

.hero-desc {
    max-width: 760px;
    margin-top: 10px;
    color: #333;
    font-size: 16px;
    line-height: 1.7;
}

.version-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    margin-top: 16px;
}

.version-row span,
.version-row em {
    color: #555;
    font-size: 13px;
    font-style: normal;
}

.version-row strong {
    border-radius: 5px;
    background: #e8f2ff;
    color: #125ea8;
    font-size: 16px;
    padding: 6px 10px;
}

.hero-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 190px;
}

.primary-action,
.secondary-action,
.text-action {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-height: 42px;
    border-radius: 5px;
    padding: 0 16px;
    font-weight: 700;
    white-space: nowrap;
}

.primary-action {
    color: #fff;
    background: #1976d2;
}

.secondary-action {
    color: #1976d2;
    border: 1px solid #1976d2;
    background: #fff;
}

.text-action {
    color: #555;
    background: #f3f5f7;
}

.steps {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-top: 12px;
}

.step-item {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 10px;
    min-height: 96px;
    border: 1px solid #e6eef7;
    border-radius: 6px;
    padding: 12px;
    background: #fbfdff;
}

.step-item span {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #1976d2;
    color: #fff;
    font-weight: 700;
}

.step-item p,
.switch-item p,
.permission-step p,
.section-heading p {
    margin-top: 6px;
    color: #555;
    font-size: 13px;
    line-height: 1.55;
}

.history-timeline {
    position: relative;
    margin-top: 16px;
    padding-left: 18px;
}

.history-timeline::before {
    position: absolute;
    top: 8px;
    bottom: 8px;
    left: 5px;
    width: 2px;
    background: #d7e5f2;
    content: '';
}

.history-timeline-item {
    position: relative;
    display: grid;
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 14px;
    padding: 0 0 22px;
}

.history-timeline-item::before {
    position: absolute;
    top: 7px;
    left: 1px;
    width: 10px;
    height: 10px;
    border: 2px solid #4f9bd3;
    border-radius: 50%;
    background: #fff;
    content: '';
    z-index: 1;
}

.history-timeline-date {
    padding-top: 4px;
    color: #707780;
    font-size: 13px;
}

.history-timeline-body {
    border: 1px solid #e1e8ef;
    border-radius: 4px;
    background: #fbfcfe;
    padding: 12px 16px;
}

.history-timeline-body h3 {
    margin: 0 0 8px;
    color: #1264ae;
    font-size: 16px;
}

.history-timeline-body ul {
    margin: 0;
    padding-left: 18px;
    color: #333;
    line-height: 1.7;
}

@media (max-width: 600px) {
    .install-hero,
    .permission-tip,
    .permission-guide,
    .switch-list,
    .steps,
    .history-timeline-item {
        grid-template-columns: 1fr;
        gap: 4px;
        padding-left: 0;
    }

    .history-timeline-date {
        padding-left: 0;
    }

    .history-timeline::before,
    .history-timeline-item::before {
        display: none;
    }

    h1 {
        font-size: 26px;
    }

    .hero-actions {
        min-width: 0;
    }
}
</style>
