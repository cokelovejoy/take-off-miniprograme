# 全国实时统计正在起飞的人数小程序

一个基于 Taro 框架开发的多端小程序项目，支持微信、支付宝、抖音、百度、京东、QQ 小程序，以及 H5、React Native 和鸿蒙应用。

## 技术栈

- **框架**: Taro 4.1.9 + React 18
- **编译器**: Webpack 5
- **样式**: Sass/SCSS
- **设计宽度**: 750px（微信小程序标准）
- **代码规范**: ESLint + Stylelint + Commitlint

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
# 微信小程序（主要平台）
npm run dev:weapp

# H5 网页应用
npm run dev:h5

# 支付宝小程序
npm run dev:alipay

# 百度小程序
npm run dev:swan

# 抖音/头条小程序
npm run dev:tt

# QQ 小程序
npm run dev:qq

# 京东小程序
npm run dev:jd

# 鸿蒙混合应用
npm run dev:harmony-hybrid

# React Native
npm run dev:rn
```

### 生产构建

```bash
# 微信小程序
npm run build:weapp

# 其他平台同理
npm run build:h5
npm run build:alipay
# ...
```

## 项目结构

```
take-off-miniprograme/
├── src/                    # 源代码目录
│   ├── app.js             # 应用入口文件
│   ├── app.config.js      # 全局配置
│   ├── app.scss           # 全局样式
│   ├── index.html         # H5 入口文件
│   └── pages/             # 页面组件
│       └── index/         # 首页
│           ├── index.jsx
│           ├── index.config.js
│           └── index.scss
├── config/                 # 配置文件
│   ├── index.js           # 主配置文件
│   ├── dev.js             # 开发环境配置
│   └── prod.js            # 生产环境配置
├── dist/                   # 编译输出目录
├── .env.development        # 开发环境变量
├── .env.test              # 测试环境变量
├── .env.production        # 生产环境变量
├── project.config.json    # 微信小程序项目配置
├── CLAUDE.md              # Claude Code 项目指引
└── package.json           # 项目依赖配置
```

## 平台支持

| 平台 | 开发命令 | 构建命令 | 状态 |
|------|---------|---------|------|
| 微信小程序 | `npm run dev:weapp` | `npm run build:weapp` | ✅ |
| 支付宝小程序 | `npm run dev:alipay` | `npm run build:alipay` | ✅ |
| 抖音小程序 | `npm run dev:tt` | `npm run build:tt` | ✅ |
| 百度小程序 | `npm run dev:swan` | `npm run build:swan` | ✅ |
| QQ 小程序 | `npm run dev:qq` | `npm run build:qq` | ✅ |
| 京东小程序 | `npm run dev:jd` | `npm run build:jd` | ✅ |
| H5 应用 | `npm run dev:h5` | `npm run build:h5` | ✅ |
| React Native | `npm run dev:rn` | `npm run build:rn` | ✅ |
| 鸿蒙混合应用 | `npm run dev:harmony-hybrid` | `npm run build:harmony-hybrid` | ✅ |

## 开发规范

### Git 提交规范

项目使用 Husky + Commitlint 强制执行 [约定式提交](https://www.conventionalcommits.org/zh-hans/) 规范。

提交格式：

```
<type>(<scope>): <subject>
```

常用 type：
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具链更新

示例：
```bash
git commit -m "feat: 添加用户登录功能"
git commit -m "fix: 修复数据加载异常"
```

### 代码规范

- **ESLint**: 使用 `taro/react` 预设
- **Stylelint**: 标准 SCSS 配置
- **响应式设计**: 基于 750px 设计稿，自动转换单位

## 配置说明

### 环境变量

项目支持多环境配置，通过 `.env.*` 文件管理：

- `.env.development` - 开发环境
- `.env.test` - 测试环境
- `.env.production` - 生产环境

### 微信小程序配置

在 `project.config.json` 中配置微信开发者工具相关设置：

- AppID: 游客模式（开发测试用）
- 输出目录: `./dist`
- 编译配置由 Webpack 处理

## 浏览器兼容性

### 开发环境
- 支持 ES6 模块的现代浏览器
- Node.js 维护版本

### 生产环境
- 最近 3 个版本的主流浏览器
- Android >= 4.1
- iOS >= 8

## 相关文档

- [Taro 官方文档](https://taro-docs.jd.com/)
- [React 官方文档](https://react.dev/)
- [Taro UI 组件库](https://taro-ui.jd.com/)

## 许可证

私有项目

## 项目说明

更多开发指引和架构说明请参考 [CLAUDE.md](./CLAUDE.md)。
