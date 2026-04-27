# Taro 跨端验证项目

基于 [Taro](https://taro.zone/) 4.2.0 构建的跨端开发验证项目，使用 React 18 + TypeScript + Sass 技术栈。

## 已验证平台

| 平台 | 状态 | 说明 |
|------|------|------|
| 微信小程序 | ✅ 已验证 | 编译运行正常 |
| 支付宝小程序 | ✅ 已验证 | 编译运行正常 |
| 抖音小程序 | ✅ 已验证 | 编译运行正常 |
| H5 | ✅ 已验证 | 编译运行正常 |

## 技术栈

- **框架**: Taro 4.2.0
- **前端框架**: React 18
- **语言**: TypeScript
- **样式**: Sass
- **构建工具**: Webpack 5
- **代码规范**: ESLint + Stylelint + Commitlint + Husky

## 项目结构

```
.
├── config/                 # 编译配置
│   ├── dev.ts             # 开发环境配置
│   ├── index.ts           # 默认配置
│   └── prod.ts            # 生产环境配置
├── src/                   # 源码目录
│   ├── pages/             # 页面文件
│   │   └── index/         # 首页
│   ├── app.config.ts      # 全局配置
│   ├── app.scss           # 全局样式
│   ├── app.ts             # 入口文件
│   └── index.html         # H5 入口
├── types/                 # 全局类型定义
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
└── babel.config.js        # Babel 配置
```

## 快速开始

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn
```

### 开发模式

```bash
# 微信小程序
npm run dev:weapp

# 支付宝小程序
npm run dev:alipay

# 抖音小程序
npm run dev:tt

# H5
npm run dev:h5
```

### 构建生产包

```bash
# 微信小程序
npm run build:weapp

# 支付宝小程序
npm run build:alipay

# 抖音小程序
npm run build:tt

# H5
npm run build:h5
```

## 其他支持平台

项目还预置了以下平台的构建命令，但**暂未经过验证**：

- 百度小程序：`npm run dev:swan` / `npm run build:swan`
- QQ 小程序：`npm run dev:qq` / `npm run build:qq`
- 京东小程序：`npm run dev:jd` / `npm run build:jd`
- React Native：`npm run dev:rn` / `npm run build:rn`
- Harmony Hybrid：`npm run dev:harmony-hybrid` / `npm run build:harmony-hybrid`

## 代码提交规范

项目使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范，提交信息需遵循以下格式：

```
<type>: <description>
```

允许的 `type` 类型：`build`、`chore`、`ci`、`docs`、`feat`、`fix`、`perf`、`refactor`、`revert`、`style`、`test`

## 环境要求

- Node.js >= 18
- 支持 ES6 Module 的现代浏览器

## 许可证

[MIT](LICENSE)
