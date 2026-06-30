# 🎮 坦克大战 (Tank Battle Game)

一个经典的坦克大战HTML5游戏，使用原生JavaScript开发，无需任何依赖。

![坦克大战](https://img.shields.io/badge/Game-Tank%20Battle-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 游戏特色

- 🎮 经典坦克大战玩法
- 🎨 炫酷的霓虹风格界面
- 🤖 智能敌人AI
- 📈 多关卡挑战系统
- 💥 砖墙可被摧毁
- 🏆 积分系统

## 🎮 操作说明

| 按键 | 功能 |
|------|------|
| ⬆️⬇️⬅️➡️ 或 W A S D | 移动坦克 |
| 空格键 | 发射子弹 |
| P | 暂停/继续游戏 |

## 🚀 快速开始

### 方法一：直接打开
1. 下载 `index.html` 文件
2. 双击文件在浏览器中打开即可游戏

### 方法二：使用本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx serve

# 使用 PHP
php -S localhost:8000
```
然后访问 `http://localhost:8000`

### 方法三：在线游玩
直接访问 GitHub Pages: https://yourusername.github.io/tank-battle-game/

## 🎯 游戏目标

- 🎖️ 消灭所有敌人坦克获得胜利
- 🛡️ 保护你的基地（底部黄色区域）
- 💔 你有3条生命，被击中会损失生命
- ⬆️ 每通过一关，敌人数量和难度会增加

## 🤖 敌人类型

| 颜色 | 速度 | 血量 | 分数 |
|------|------|------|------|
| 🔴 红色 | 慢 | 1 | 100 |
| 🟠 橙色 | 中 | 2 | 100 |
| 🟣 紫色 | 快 | 3 | 100 |

## 🛠️ 技术栈

- **HTML5 Canvas** - 游戏渲染
- **原生 JavaScript** - 游戏逻辑
- **CSS3** - 界面样式

## 📁 项目结构

```
tank-battle-game/
│
├── index.html      # 游戏主文件
└── README.md       # 项目说明
```

## 🎨 截图

游戏界面包含：
- 炫酷的霓虹绿色主题
- 实时显示生命、得分、关卡和敌人数量
- 经典的砖墙地图设计

## 🔮 未来计划

- [ ] 添加音效和背景音乐
- [ ] 更多关卡地图
- [ ] 道具系统（护盾、加速等）
- [ ] 双人对战模式
- [ ] 移动端触控支持
- [ ] 存档功能

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📮 联系方式

如有问题或建议，欢迎在 Issues 中提出！

---

⭐ 如果喜欢这个游戏，请给个 Star！⭐