<div align="center">

# 🎮 坦克大战 · Tank Battle

**一个文件就是全部游戏**：HTML5 Canvas + 原生 JavaScript，零依赖、零外部资源（音效由 WebAudio 现场合成）

[![HTML5](https://img.shields.io/badge/HTML5-Canvas-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/API/Canvas_API)
[![JS](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)]()
[![deps](https://img.shields.io/badge/dependencies-0-brightgreen)]()
[![single file](https://img.shields.io/badge/single--file-index.html-57a6ff)]()
[![License](https://img.shields.io/badge/License-MIT-blue)]()

<img src="docs/screenshot-game.png" alt="游戏画面" width="620" />

<sub>玩家（青色）在砖墙迷宫里守基地，敌军分轻/中/重三型从顶部压进；碎砖、弹道、爆炸粒子都是实时算的。</sub>

</div>

---

## 玩法

守住底部基地，清空每一波敌军。**砖墙可以打穿，钢墙不行**——路是自己开的，也可能被自己堵死。

| 按键 | 功能 |
| --- | --- |
| `W A S D` / `↑ ↓ ← →` | 移动 |
| `空格` / `J` | 开火（按住连发） |
| `P` | 暂停 / 继续 |
| `R` | 重开 |
| 移动端 | 屏幕下方虚拟方向键 + FIRE |

通关条件：本关敌军全部消灭。基地被摧毁或三条命耗尽，本局结束。

## 直接玩

```bash
# 方式一：双击 index.html 即可（无构建、无需服务器）
# 方式二：起个静态服务器，方便手机同局域网试玩
python -m http.server 8000
```

## 有什么

| 系统 | 说明 |
| --- | --- |
| **三档敌军** | 轻型（1 血、慢）/ 中型（2 血、中速）/ 重型（3 血、快、射速高），血量越高分数越高 |
| **四类地形** | 砖墙（可摧毁）、钢墙（挡弹不挡视野）、水面（挡车不挡弹，会动）、基地 |
| **四种道具** | 护盾 6s / 速射 8s / 加命 / 清场，击毁敌军有 16% 概率掉落，随机出现在敌方位 |
| **敌军 AI** | 60% 概率朝基地或玩家方向压进，其余随机游走；撞墙立即换向，与玩家对齐即开火 |
| **打击感** | 炮口闪光、飞溅粒子、屏幕震动、爆炸余波，全部按 `dt` 计算，帧率无关 |
| **音效** | WebAudio 振荡器合成，没有任何音频文件；可一键静音 |
| **最高分** | `localStorage` 本地保存 |

## 三个实现细节

**1. 帧率无关的物理**

所有速度都是「像素/秒」，每帧乘 `dt`（并夹在 50ms 上限内，防止切标签页回来时瞬移）：

```js
const dt = Math.min(0.05, (now - last) / 1000);
tank.x += speed * dt;
```

**2. 分步移动，避免穿墙**

子弹 400px/s，一帧就走 6.7px，直接判断会穿墙。所以按 5px 切片推进，每一小步都做碰撞检测：

```js
const steps = Math.max(1, Math.ceil(dist / 5));
for (let s = 0; s < steps && !dead; s++) { /* 前进 dist/steps 并检测 */ }
```

**3. 地图只写 13×13，边框由代码补**

手写 15 位字符串最容易错位。所以内部地图只写 13×13，四周一圈钢墙在构建时生成：

```
..#...#...#..       ===============
..#...#...#..       =..#...#...#..=
.....P.......  →    =.....P.......=
.....#B#.....       =.....#B#.....=
                    ===============
```

## 关卡

三张地图循环，难度按关卡递增：敌军总数 `4 + 2×关卡`，同时在场上限 `3 + 关卡/2`（最多 6），重型单位从第 3 关开始出现。

| 关卡 | 特点 |
| --- | --- |
| 1 | 对称砖墙迷宫，适合熟悉手感 |
| 2 | 中段水池 + 双层钢墙，走位空间被切碎 |
| 3 | 回字形堡垒，基地被砖墙层层包住，得自己打出门 |

## 目录

```
tank-battle-game/
├── index.html              # 全部内容：结构 + 样式 + 游戏逻辑
├── tests/
│   └── smoke.js            # 冒烟检查：语法 + DOM 节点 + 无外部资源
├── docs/
│   ├── screenshot-game.png
│   └── screenshot-start.png
├── LICENSE
└── README.md
```

## 自检

单文件项目没有构建环节，改完容易「静默坏掉」（比如改了 id 但 JS 没跟上）。用一条命令兜住：

```bash
node tests/smoke.js
```

检查四项：内联脚本能否通过 `node --check`、必需 DOM 节点是否齐全、是否引用了外部资源（本项目号称断网可玩）、文件体积是否在合理区间。

## 优化方向

- [ ] 敌人寻路：现在是「朝目标方向 + 撞墙换向」，可换成 BFS/A* 找最近通路
- [ ] 关卡编辑器：把地图从字符串改成可视化编辑，导出 JSON
- [ ] 双人对战：分屏或同一画布双人，共用键盘映射
- [ ] 移动端体感：陀螺仪或摇杆替代方向键

## License

MIT
