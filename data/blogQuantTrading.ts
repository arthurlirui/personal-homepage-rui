import type { BlogPost } from './blog'

//
// 「量化交易系统拆解 / Inside the Trading Machine」系列（8 篇）
// 素材来源：D:\Code\quant-trading（README、docs/modules、核心源码与本地运行截图）
// 图片目录：public/uploads/blog/quant-trading/
//

export const quantTradingPosts: BlogPost[] = [
  {
    id: 'quant-trading-architecture',
    title: 'Inside the Trading Machine: Architecture and the Real-Time Path',
    titleZh: '量化交易系统拆解：整机架构与实时链路',
    excerpt:
      'A crypto trading system that spans eight exchanges, eight strategies, LLM forecasts, news sentiment and a lock-free multicore engine. Part one maps the whole machine: clients, gateway, core engines, persistence and the path a kline takes to an order.',
    excerptZh:
      '一个覆盖 8 个交易所、8 大策略、LLM 预测、新闻情绪与无锁多核引擎的加密货币交易系统。第一篇先画整机地图：入口、网关、核心引擎、持久化，以及一根 K 线走到订单的完整路径。',
    date: '2026-12',
    tags: ['Architecture', 'FastAPI', 'Quant Trading', 'System Design'],
    category: 'quant-trading',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/architecture.svg',
    sections: [
      {
        title: 'System Scope and Coverage',
        titleZh: '系统定位与覆盖范围',
        blocks: [
          {
            type: 'paragraph',
            text: 'Quant Trading System is a multi-strategy, multi-core trading platform with an LLM layer, built around spot, USDⓈ-M futures and DEX venues. It connects eight exchanges behind one abstraction, runs eight strategies on a shared signal vocabulary, simulates the same strategies in an event-driven backtest, schedules nine news adapters, and exposes everything through a FastAPI gateway with a React terminal, a Tauri desktop shell and a Typer CLI.',
            textZh:
              'Quant Trading System 是一个多策略、多核、带 LLM 增强层的交易平台，覆盖现货、USDⓈ-M 合约与 DEX 场所。它用一层统一抽象接入 8 个交易所，让 8 大策略说同一种信号语言，用事件驱动回测复用同一批策略，定时调度 9 个新闻适配器，再通过 FastAPI 网关对外提供 React 终端、Tauri 桌面端与 Typer 命令行三个入口。',
          },
          {
            type: 'metrics',
            items: [
              { label: '交易所', labelEn: 'Venues', value: '8 个', valueEn: '8' },
              { label: '内置策略', labelEn: 'Strategies', value: '8 个', valueEn: '8' },
              { label: '技术指标', labelEn: 'Indicators', value: '29 个', valueEn: '29' },
              { label: '算法注册项', labelEn: 'Registered algorithms', value: '40 个', valueEn: '40' },
            ],
          },
          {
            type: 'paragraph',
            text: 'It is written to be useful without paid infrastructure: Binance defaults to testnet, three news sources work with no API key, and platforms without credentials drop into a local simulation mode instead of refusing to start. Tests cover strategy vocabulary, the rate limiter, sentiment scoring, the optimizer, exchange registries and DEX executors, with HTTP calls mocked.',
            textZh:
              '它被设计成不依赖付费基础设施也能跑起来：Binance 默认连测试网，三个新闻源完全不需要 API Key，没有凭证的交易所会切到本地模拟模式而不是拒绝启动。测试覆盖策略信号词汇、限流器、情绪打分、参数优化器、交易所注册表与 DEX 执行器，HTTP 请求使用 mock。',
          },
        ],
      },
      {
        title: 'Layered Architecture and Responsibilities',
        titleZh: '分层架构与职责划分',
        blocks: [
          {
            type: 'paragraph',
            text: 'The repository separates five layers. The client layer holds React 19 pages, the Tauri Workbench and the CLI. The gateway is FastAPI with Pydantic Settings, CORS, startup lifespans, hot exchange switching, the news scheduler and the algorithm profile. The core layer is backend/app/core, split into exchange, strategies, trading, llm, websearch, backtest, optimizer, multicore, indicators and algorithm. Below it sit async SQLAlchemy models and, only in multicore mode, a POSIX shared-memory ring buffer. The outer layer is the venues themselves: five centralized exchanges and three decentralized venues.',
            textZh:
              '仓库分成五层。客户端层包含 React 19 页面、Tauri Workbench 与 CLI。网关层是 FastAPI，负责 Pydantic Settings、CORS、启动生命周期、交易所热切换、新闻调度器与算法组合。核心层位于 backend/app/core，拆成 exchange、strategies、trading、llm、websearch、backtest、optimizer、multicore、indicators 与 algorithm。再往下是异步 SQLAlchemy 模型，以及只在多核模式使用的 POSIX 共享内存环形缓冲。最外层是 8 个交易场所：5 个中心化交易所与 3 个去中心化场所。',
          },
          {
            type: 'bullets',
            items: [
              'Clients: React Terminal with 7 routes, Tauri Workbench with Allotment panels, and quant-cli with 8 command groups. The browser never imports backend code.',
              'Gateway: REST under /api/v1 plus three WebSocket streams (/ws/market/{symbol}, /ws/signals, /ws/news). It owns runtime strategy instances and connector lifecycles.',
              'Core engines: exchange connectors and executors, strategy registry and factory, trading executor and risk manager, forecast and news intelligence, backtest and optimizer, multicore orchestration.',
              'Data layer: eight SQLAlchemy tables with string IDs for logical joins, no ORM relationships; Klines use a composite unique index for idempotent ingestion.',
              'Venues: five CEX (Binance, OKX, Bybit, Gate.io, Kraken) and three DEX (Solana Jupiter, Robinhood Chain Uniswap V3, Hyperliquid).',
            ],
            itemsZh: [
              '客户端：7 个路由的 React 终端、Allotment 分栏的 Tauri Workbench、8 个命令组的 quant-cli。浏览器端不引用任何后端代码。',
              '网关：/api/v1 下的 REST 与三路 WebSocket（/ws/market/{symbol}、/ws/signals、/ws/news），持有运行时策略实例与连接器生命周期。',
              '核心引擎：交易所连接器与执行器、策略注册表与工厂、交易执行器与风控、预测与新闻智能、回测与参数优化、多核编排。',
              '数据层：8 张 SQLAlchemy 表，用字符串 ID 做逻辑关联，不使用 ORM relationship；K 线用复合唯一索引保证幂等入库。',
              '交易场所：5 个 CEX（Binance、OKX、Bybit、Gate.io、Kraken）与 3 个 DEX（Solana Jupiter、Robinhood Chain Uniswap V3、Hyperliquid）。',
            ],
          },
        ],
      },
      {
        title: 'The Real-Time Kline-to-Order Path',
        titleZh: '从 K 线到订单的实时链路',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/signal-pipeline.svg',
              alt: 'Pipeline from venue feed through broadcast, strategy, fusion and a side risk module to execution, with persistence and WebSocket fan-out',
              altZh: '从交易所行情经过广播、策略、融合与风控闸门到执行的主链路，附持久化与 WebSocket 分发',
              caption: 'Six stages on the live path. The offline backtest reuses stage 03 (strategy.on_kline) with a simulated fill instead of an exchange executor.',
              captionZh: '实时链路的六个阶段。离线回测复用第 03 段（strategy.on_kline），只把交易所执行器换成模拟成交。',
            },
          },
          {
            type: 'paragraph',
            text: 'A live kline starts at an ExchangeConnector: Binance pushes final kline frames over a native WebSocket, ccxt venues poll or watch OHLCV, and DEX connectors synthesize kline and ticker events from REST polls. In single-process mode the bar enters an asyncio queue; in multicore mode a producer process pushes it into SharedRingBuffer and each strategy worker reads the latest consistent frame. The strategy turns the bar into a Signal, optional fusion blends LLM strength and news sentiment, and the venue executor sends the order. main.py then updates the strategy position, records PnL in RiskManager, saves the Order row and strategy and execution logs, and broadcasts signal and market events to the UI over WebSockets. Positions stay in executor memory; the Position and Trade models exist in the schema, but the current live path does not write them.',
            textZh:
              '一根实时 K 线从 ExchangeConnector 开始：Binance 用原生 WebSocket 推送已收盘 K 线，ccxt 交易所轮询或订阅 OHLCV，DEX 连接器用 REST 轮询合成 K 线与 ticker 事件。单进程模式下这根 K 线进入 asyncio 队列；多核模式下由行情生产者进程写入 SharedRingBuffer，各策略进程读取最新的一致帧。策略把 K 线变成 Signal，可选融合层混入 LLM 强度与新闻情绪，最后由交易所执行器下单。main.py 随后更新策略持仓、在 RiskManager 记录盈亏、保存 Order 行与策略及执行日志，并把信号与行情事件经 WebSocket 分发给前端。持仓留在执行器内存中；Position 与 Trade 模型已定义在数据层，但当前实时路径尚未写入它们。',
          },
          {
            type: 'quote',
            text: 'Live trading and backtesting share one contract: strategy.on_kline(kline) returns a Signal. Only the harness around it changes, and that keeps research honest.',
            textZh: '实盘与回测共用同一个契约：strategy.on_kline(kline) 返回 Signal。变化的只是外面的套架，这让研究保持诚实。',
          },
        ],
      },
      {
        title: 'Core Design Decisions and Their Impact',
        titleZh: '影响全局的核心设计取舍',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Contracts plus registries: exchanges, strategies and indicators all use ABCs with registry and factory functions. Adding a venue or a strategy means implementing a contract and registering it, not editing callers.',
              'Five signal verbs: buy, sell, close_long, close_short and hold are shared by strategies, backtest, executors and the CLI. Early aliases such as close_buy were normalized away.',
              'Degradation instead of failure: LLM outages fall back to statistical prediction; missing credentials switch CEX and DEX executors to simulation; Hyperliquid without a key simulates at mark price; three news sources need no key.',
              'Composable algorithm profile: AlgorithmEngine runs selected indicators, features, model and strategy per bar, then returns an ExecutionResult containing a Signal. Order placement remains outside the engine.',
              'Timeframe and persistence choices: Kline open_time uses 64-bit milliseconds because 32-bit integers overflow; model relations stay deliberate string IDs so async sessions never trigger implicit lazy loads.',
            ],
            itemsZh: [
              '契约加注册表：交易所、策略与指标都采用 ABC 加注册表和工厂。新增一个场所或策略只需要实现契约并注册，不用改调用方。',
              '五个信号动词：buy、sell、close_long、close_short 与 hold 贯穿策略、回测、执行器与 CLI。早期 close_buy 一类别名已经被统一掉。',
              '降级而不是失败：LLM 不可用时退到统计预测；缺少凭证时 CEX 与 DEX 执行器切到模拟成交；Hyperliquid 无私钥时按标记价模拟；三个新闻源无需 Key。',
              '可组合的算法组合：AlgorithmEngine 每根 K 线按选定的指标、特征、模型与策略执行，返回含 Signal 的 ExecutionResult；下单仍在引擎之外。',
              '时间与持久化取舍：K 线 open_time 使用 64 位毫秒时间戳，避免 32 位溢出；模型之间刻意只用字符串 ID 关联，避免异步会话隐式懒加载。',
            ],
          },
          {
            type: 'paragraph',
            text: 'These choices explain much of the later behaviour. Because exchange data and execution are separate contracts, DEXes that cannot cancel orders or support futures report that difference instead of pretending. Because the signal vocabulary is narrow, backtest fills and live execution cannot drift into different dialects. And because every optional external service has a fallback, the system boots on a laptop with no keys at all.',
            textZh:
              '这些选择解释了后面的许多行为。因为行情与执行是两份独立契约，不能撤单或不支持合约的 DEX 会如实报告差异，而不是假装支持。因为信号词汇足够窄，回测成交与实盘执行不会漂成两种方言。也因为每个外部可选项都有降级路径，系统在一台没有任何 Key 的笔记本上也能启动。',
          },
        ],
      },
      {
        title: 'Persistence and Data Model',
        titleZh: '持久化与数据形态',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/data-model.svg',
              alt: 'Eight database tables: strategies as a hub with logical strategy_id links to orders, positions, trades and strategy_logs, plus backtest_runs, klines and news_items',
              altZh: '八张数据表：strategies 通过逻辑 strategy_id 关联 orders、positions、trades、strategy_logs，另有 backtest_runs、klines 与 news_items',
              caption: 'Eight tables, logical foreign keys and manual joins. Runtime writes orders, logs and backtest summaries; positions stay in memory and full backtest details are cached.',
              captionZh: '8 张表、逻辑外键与手动 JOIN。运行时写入订单、日志与回测摘要；持仓留在内存，完整回测明细走缓存。',
            },
          },
          {
            type: 'paragraph',
            text: 'SQLAlchemy 2.0 runs asynchronously over SQLite in development and PostgreSQL in production. Strategy instances live in strategies; orders, positions, trades and strategy_logs carry a logical strategy_id. In the current runtime, orders and strategy_logs are written live, positions stay in executor memory, and backtest_runs stores only the summary while full trades and equity live in a 20-entry in-memory cache. Klines are independent with a UNIQUE (symbol, interval, open_time) index, and news_items has a UNIQUE url column that makes cross-source deduplication a database guarantee. The deliberate absence of relationship() keeps async sessions predictable: queries join IDs explicitly in business code.',
            textZh:
              'SQLAlchemy 2.0 异步访问，开发用 SQLite，生产可换 PostgreSQL。策略实例在 strategies 表；orders、positions、trades、strategy_logs 带逻辑 strategy_id。当前运行时，实时路径写入 orders 与 strategy_logs，持仓留在执行器内存，backtest_runs 只保存回测摘要，完整成交与权益曲线放在 20 条内存缓存里。K 线独立存放并建立 UNIQUE (symbol, interval, open_time) 索引，news_items 的 UNIQUE url 列让跨源去重成为数据库级保证。刻意不用 relationship() 让异步会话行为可预测：业务代码里显式按 ID 做 JOIN。',
          },
        ],
      },
      {
        title: 'A Look at the Live Terminal',
        titleZh: '实时交易终端一瞥',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-terminal.png',
              alt: 'Dark trading terminal with BTCUSDT candlestick chart, order book depth, manual order ticket, positions table and AI prediction strip',
              altZh: '深色交易终端：BTCUSDT K 线图、深度报价、手动下单面板、持仓表与 AI 预测条',
              caption: 'Local build at 127.0.0.1:5190. The main route combines a candlestick chart, depth book, order ticket, positions, strategy panel and the latest prediction.',
              captionZh: '本地构建（127.0.0.1:5190）。主页把 K 线图、深度报价、下单面板、持仓、策略面板与最新预测放在同一屏。',
            },
          },
          {
            type: 'paragraph',
            text: 'The browser app uses a dark TradingView-inspired palette. The top navigation exposes seven routes: trading, dashboard, intelligence, algorithms, news, backtest and settings. The build shown here is a local dev instance connected to a synthetic testnet feed, which is why the timer bar shows a modest BTC price and the AI strip shows a neutral fallback prediction. In later parts we will open the dashboard, algorithm page, news desk, backtest lab and settings one by one.',
            textZh:
              '浏览器应用采用类似 TradingView 的深色配色。顶部导航提供 7 个路由：交易、仪表盘、情报、算法、新闻、回测与设置。图中是连接测试网合成行情的本地开发实例，所以顶部报价在 4.8 万美金附近，AI 条显示中性的降级预测。后面几篇会依次打开仪表盘、算法页、新闻台、回测实验室与设置页。',
          },
        ],
      },
      {
        title: 'Series Roadmap and Boundaries',
        titleZh: '系列路线与边界',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Part 2: the exchange layer, eight venues, the weight-based Binance rate limiter and Hyperliquid EVM signing.',
              'Part 3: the strategy engine, eight strategies, the volume surge formula, 29 indicators and algorithm profiles.',
              'Part 4: execution and risk, signal routing, order lifecycle and USDⓈ-M futures.',
              'Part 5: intelligence, LLM predictors, three-factor fusion, news sentiment, and the black swan arbitrage radar.',
              'Part 6: the event-driven backtest and the grid search plus walk-forward optimizer.',
              'Part 7: the lock-free shared-memory multicore engine.',
              'Part 8: CLI, web terminal, Tauri desktop and deployment.',
            ],
            itemsZh: [
              '第二篇：交易所层、8 个场所、按权重计量的 Binance 限流器与 Hyperliquid EVM 签名。',
              '第三篇：策略引擎、8 大策略、量价突变公式、29 个指标与算法组合。',
              '第四篇：执行与风控、信号路由、订单生命周期与 USDⓈ-M 合约。',
              '第五篇：智能层，LLM 预测、三因子融合、新闻情绪与黑天鹅套利雷达。',
              '第六篇：事件驱动回测与网格搜索加滚动验证优化器。',
              '第七篇：无锁共享内存多核引擎。',
              '第八篇：CLI、Web 终端、Tauri 桌面端与部署。',
            ],
          },
          {
            type: 'paragraph',
            text: 'One framing note before we go deeper: this is an engineering and research platform, not a promise of profit. It defaults to testnet, simulates orders without credentials, mocks HTTP in tests, and documents its gaps openly. Read the series as a tour of how the components fit together, with the trade-offs and failure modes shown rather than hidden.',
            textZh:
              '深入之前先定个调：这是一个工程与研究平台，不是盈利承诺。它默认连接测试网，没有凭证时模拟下单，测试里 mock 掉 HTTP，也把缺口写在明面上。请把整个系列当作一次组件协作方式的导览，取舍与失败模式都会摊开讲，而不是藏起来。',
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-exchanges',
    title: 'Inside the Trading Machine: Exchange Abstractions and Venue Integration',
    titleZh: '量化交易系统拆解：交易所抽象与多场所接入',
    excerpt:
      'Five CEX venues and three DEX venues differ in protocols, credentials and even whether an order can be cancelled. The exchange layer reduces all of them to two contracts, a registry and a factory, then handles the ugly parts: WebSocket reconnects, weight-based rate limiting and EVM order signing.',
    excerptZh:
      '5 个 CEX 与 3 个 DEX 在协议、凭证乃至能否撤单上都不同。交易所层把它们压缩成两份契约、一个注册表与一个工厂，再处理那些麻烦的细节：WebSocket 重连、按权重计量的限流，以及 EVM 订单签名。',
    date: '2026-12',
    tags: ['Exchanges', 'CCXT', 'WebSocket', 'DEX', 'Rate Limiter'],
    category: 'quant-trading',
    readTime: '11 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/exchange-interface.svg',
    sections: [
      {
        title: 'Market Data and Execution Contracts',
        titleZh: '行情与执行分离的契约设计',
        blocks: [
          {
            type: 'paragraph',
            text: 'Market data and order execution change for different reasons, so the exchange package defines two abstract base classes. ExchangeConnector covers connections, subscriptions, tickers, klines, order books and exchange info. ExchangeExecutor covers order creation, cancellation, queries, positions, account state and signal execution. A venue may be excellent at data and absent at execution; keeping the interfaces separate lets the registry compose them without forcing a false symmetry.',
            textZh:
              '行情与执行因为不同原因变化，所以 exchange 包定义了两个抽象基类。ExchangeConnector 负责连接、订阅、ticker、K 线、订单簿与交易所信息；ExchangeExecutor 负责下单、撤单、查询、持仓、账户与信号执行。一个场所可能擅长行情却没有执行能力；把接口拆开，注册表就能自由组合，而不必强加虚假的对称性。',
          },
          {
            type: 'bullets',
            items: [
              'Connector contract: event hooks on and off, lifecycle start, subscribe and stop, plus get_ticker, get_klines, get_orderbook, get_exchange_info and get_account.',
              'Executor contract: lifecycle start and stop, create_order, cancel_order, order and position queries, get_account and execute_signal.',
              'Class metadata tells the rest of the system what to expect: supports_ws, supports_futures, needs_credentials.',
              'registry.py keeps SUPPORTED_EXCHANGES metadata, caches one connector and one executor singleton, maps raw order statuses into pending, open, filled, cancelled and rejected, and exposes select_exchange for hot switching.',
            ],
            itemsZh: [
              '连接器契约：事件钩子 on 与 off、生命周期 start、subscribe、stop，以及 get_ticker、get_klines、get_orderbook、get_exchange_info 与 get_account。',
              '执行器契约：生命周期 start 与 stop、create_order、cancel_order、订单与持仓查询、get_account 与 execute_signal。',
              '类元信息告诉系统其余部分该期待什么：supports_ws、supports_futures、needs_credentials。',
              'registry.py 维护 SUPPORTED_EXCHANGES 元数据，缓存一个连接器与一个执行器单例，把各场所原始订单状态映射为 pending、open、filled、cancelled、rejected，并提供 select_exchange 做热切换。',
            ],
          },
        ],
      },
      {
        title: 'Supported Venues and Capabilities',
        titleZh: '支持的交易所与能力矩阵',
        blocks: [
          {
            type: 'metrics',
            items: [
              { label: '交易场所', labelEn: 'Venues', value: '8 个', valueEn: '8' },
              { label: '中心化交易所', labelEn: 'CEX', value: '5 个', valueEn: '5' },
              { label: '去中心化场所', labelEn: 'DEX', value: '3 个', valueEn: '3' },
              { label: '支持合约', labelEn: 'Futures enabled', value: '5 个', valueEn: '5' },
            ],
          },
          {
            type: 'bullets',
            items: [
              'Binance: native WebSocket kline, ticker and depth20 streams, native REST spot and USDⓈ-M futures executors, supports_ws true.',
              'OKX, Bybit, Gate.io, Kraken: CcxtConnector and CcxtExecutor; all support futures except Kraken in the registry metadata.',
              'Solana: DexConnector and DexExecutor over Jupiter quote and swap APIs; spot only, no order book, no cancellation.',
              'Robinhood Chain: Arbitrum Orbit L2 (chainId 4663), Uniswap V3 Quoter for quotes and SwapRouter for swaps through web3.py; spot only.',
              'Hyperliquid: REST info endpoints for klines, ticker, L2 book and metadata; EVM-signed orders on an L1 order book; perpetual futures supported, no spot DEX cancellation.',
            ],
            itemsZh: [
              'Binance：原生 WebSocket 的 K 线、ticker 与 depth20 流，原生 REST 现货与 USDⓈ-M 合约执行器，supports_ws 为真。',
              'OKX、Bybit、Gate.io、Kraken：共用 CcxtConnector 与 CcxtExecutor；注册元数据中除 Kraken 外都支持合约。',
              'Solana：基于 Jupiter quote 与 swap API 的 DexConnector、DexExecutor；仅现货，无传统订单簿，不可撤单。',
              'Robinhood Chain：Arbitrum Orbit L2（chainId 4663），通过 web3.py 调用 Uniswap V3 Quoter 报价、SwapRouter 兑换；仅现货。',
              'Hyperliquid：REST info 接口提供 K 线、ticker、L2 订单簿与元数据；订单以 EVM 签名发到 L1 订单簿；支持永续合约，现货侧不可撤单。',
            ],
          },
        ],
      },
      {
        title: 'Runtime Venue Switching and Its Edge Cases',
        titleZh: '运行时切换与暴露的生命周期问题',
        blocks: [
          {
            type: 'paragraph',
            text: 'POST /api/v1/exchanges/select changes the active venue without restarting the server. That small feature exposed three subtle lifecycle bugs, all fixed and recorded in the changelog. First, the subscription set was not cleared, so the new connector never called start() and market data silently stopped. Second, event listeners stayed bound to the old connector, so frames were not broadcast to WebSocket clients or strategies. Third, DEX pollers invoked async event callbacks synchronously, so coroutines were never awaited and ticker and kline broadcasts disappeared. After a switch the gateway now re-subscribes active strategy symbols and rebinds the listeners.',
            textZh:
              'POST /api/v1/exchanges/select 无需重启服务就能切换当前场所。这个小功能暴露了三个隐蔽的生命周期缺陷，均已修复并记入更新日志。第一，订阅集合没有清空，新连接器的 start() 从未调用，行情静默停止。第二，事件监听器仍绑在旧连接器上，帧不会广播给 WebSocket 客户端或策略。第三，DEX 轮询器用同步方式调用异步回调，协程从未被 await，ticker 与 K 线广播直接消失。现在切换后会重新订阅活跃策略的 symbol 并重绑监听器。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-settings.png',
              alt: 'Settings page with eight exchange cards, LLM integration weight sliders, risk status metrics and Binance used-weight indicator',
              altZh: '设置页：8 个交易所卡片、LLM 集成权重滑块、风控状态指标与 Binance 已用权重指示',
              caption: 'The settings route lists all eight venues, exposes fusion weights, risk status and the current Binance weight budget; switching a venue here exercises the hot-switch path.',
              captionZh: '设置页列出全部 8 个场所，展示融合权重、风控状态与当前 Binance 权重预算；在这里切换场所走的就是热切换路径。',
            },
          },
        ],
      },
      {
        title: 'Native Binance Connector and Rate Limiting',
        titleZh: 'Binance 原生接入与权重限流',
        blocks: [
          {
            type: 'paragraph',
            text: 'Binance is the only venue with a native streaming implementation. The connector subscribes to @kline_1m, @ticker and @depth20@100ms streams, maintains a local order book from incremental depth frames, falls back to REST for /api/v3/ticker, /api/v3/klines and /api/v3/depth, reconnects with exponential backoff from reconnect_min_delay to reconnect_max_delay, and runs a periodic ping health check. The executor speaks both spot and USDⓈ-M futures, including leverage, margin mode, positionSide in hedge mode and reduceOnly for closing orders.',
            textZh:
              'Binance 是唯一带原生流式实现的场所。连接器订阅 @kline_1m、@ticker 与 @depth20@100ms，用增量深度帧维护本地订单簿，REST 兜底 /api/v3/ticker、/api/v3/klines 与 /api/v3/depth，从 reconnect_min_delay 到 reconnect_max_delay 做指数退避重连，并定时 ping 做健康检查。执行器同时支持现货与 USDⓈ-M 合约，包含杠杆、保证金模式、双向持仓的 positionSide 与平仓的 reduceOnly。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/rate-limiter.svg',
              alt: 'Binance rate limiter: 60-second window of 1080 usable weights, endpoint weight table, request reserve and header calibration, 429 backoff timeline',
              altZh: 'Binance 限流器：1080 可用权重的 60 秒窗口、接口权重表、请求预占与响应头校准、429 退避时间线',
              caption: 'Weight is reserved before a request leaves, calibrated from X-MBX-USED-WEIGHT-1M, and charged once per logical request instead of once per retry.',
              captionZh: '权重在请求发出前预占，按 X-MBX-USED-WEIGHT-1M 校准，并且一次逻辑请求只扣一次，不按重试次数重复扣。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Endpoint weight table: /api/v3/depth depends on limit (5 weight at limit=5 up to 1000 at limit=1000), /api/v3/account costs 20, /api/v3/order costs 1, unknown endpoints default to 2.',
              'The usable ceiling is 1200 times SAFE_WEIGHT_RATIO 0.9 = 1080 per 60-second window, leaving headroom for other clients.',
              'The limiter estimates weight, reserves it under an asyncio lock, releases the lock during request IO, then overwrites its local counter from the response header.',
              'On 429 or 418 it respects Retry-After, otherwise backs off 0.5s, 1s, 2s, 4s, 8s up to a 30s cap, with up to 5 retries; network exceptions refund the reserved weight.',
              'GET /api/v1/market/rate-limit exposes used weight, available headroom and 429 and 418 retry counters.',
            ],
            itemsZh: [
              '接口权重表：/api/v3/depth 按 limit 查表（limit=5 时权重 5，limit=1000 时 1000），/api/v3/account 为 20，/api/v3/order 为 1，未知接口保守按 2 计。',
              '每个 60 秒窗口可用上限是 1200 乘安全系数 0.9 等于 1080，给其他客户端留余量。',
              '限流器先估算权重，在 asyncio 锁内预占，发起请求时释放锁，收到响应后用响应头覆盖本地计数。',
              '遇到 429 或 418 先尊重 Retry-After，否则按 0.5s、1s、2s、4s、8s 指数退避，上限 30s，最多重试 5 次；网络异常会退还预占权重。',
              'GET /api/v1/market/rate-limit 暴露已用权重、剩余余量与 429、418 重试计数。',
            ],
          },
        ],
      },
      {
        title: 'ccxt Integration and Simulation Fallback',
        titleZh: 'ccxt 接入与模拟成交模式',
        blocks: [
          {
            type: 'paragraph',
            text: 'OKX, Bybit, Gate.io and Kraken share CcxtConnector and CcxtExecutor, so adding another ccxt venue is a metadata entry rather than a new pair of files. Symbols are normalized between the system form BTCUSDT and ccxt form BTC/USDT, testnet mode is applied with set_sandbox_mode, and when credentials are absent the executor returns local simulated fills instead of failing. Data access still works for public REST endpoints without keys, while ordering stays in simulation.',
            textZh:
              'OKX、Bybit、Gate.io 与 Kraken 共用 CcxtConnector 与 CcxtExecutor，因此新增一个 ccxt 支持的中心化场所只需要填一条元数据，不必再写一对文件。交易对在系统写法 BTCUSDT 与 ccxt 写法 BTC/USDT 之间归一，测试网通过 set_sandbox_mode 开启；缺少凭证时执行器返回本地模拟成交而不是报错。公开 REST 行情无 Key 也能访问，下单则停留在模拟模式。',
          },
        ],
      },
      {
        title: 'DEX Execution and EVM Order Signing',
        titleZh: 'DEX 执行与 EVM 订单签名',
        blocks: [
          {
            type: 'paragraph',
            text: 'DexConnector and DexExecutor hold the shared pieces: symbol to mint or token address resolution, wallet key lookup from environment variables, simulation fallback and account valuation. Solana uses Jupiter /quote and /swap, loading a base58 keypair when solders or solana-py is available. Robinhood Chain encodes Uniswap V3 Quoter calls for quotes and SwapRouter for swaps with chainId 4663. Neither supports order cancellation, futures or a traditional order book; their get_orderbook returns empty and cancel_order reports that the venue cannot do it.',
            textZh:
              'DexConnector 与 DexExecutor 承载共性逻辑：symbol 到 mint 或代币地址的解析、从环境变量读取钱包密钥、模拟兜底与账户估值。Solana 使用 Jupiter 的 /quote 与 /swap，装着 solders 或 solana-py 时加载 base58 keypair。Robinhood Chain 用 chainId 4663，通过 Uniswap V3 Quoter 报价、SwapRouter 兑换。两者都不支持撤单、合约或传统订单簿；get_orderbook 返回空，cancel_order 明确报告该场所不支持。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/hyperliquid-signing.svg',
              alt: 'Hyperliquid signing flow: order intent, canonical JSON, keccak256, secp256k1 signature with normalized v, envelope and POST exchange, plus info endpoints and execution guardrails',
              altZh: 'Hyperliquid 签名流程：订单意图、规范化 JSON、keccak256、v 值规范化后的 secp256k1 签名、信封与 POST exchange，附 info 接口与执行护栏',
              caption: 'Hyperliquid turns an order into a canonical action JSON, hashes it with keccak256 and signs with secp256k1; the same wallet address is the trading account.',
              captionZh: 'Hyperliquid 把订单变成规范化 action JSON，用 keccak256 求哈希再用 secp256k1 签名；同一个钱包地址就是交易账户。',
            },
          },
          {
            type: 'paragraph',
            text: 'Hyperliquid is the most involved venue. Market data comes from REST endpoints: candleSnapshot, metaAndAssetCtxs, l2Book, meta and clearinghouseState. A poller turns snapshots into synthetic kline and ticker events, and kline volume is the delta of dayNtlVlm between polls so volume strategies do not see a constant 24-hour total. Orders are action JSON with sorted keys and compact separators, hashed with keccak256 and signed by the EVM key: {r, s, v} with v normalized to 27 or 28. Quantities are rounded by each coin szDecimals from cached meta, nonces are millisecond timestamps that increment on ties, and market orders use IOC with a ±5% slippage cap.',
            textZh:
              'Hyperliquid 是最复杂的场所。行情来自 REST 接口：candleSnapshot、metaAndAssetCtxs、l2Book、meta 与 clearinghouseState。轮询器把快照合成 K 线与 ticker 事件，K 线成交量取两次轮询间 dayNtlVlm 的增量，避免成交量策略看到恒定的 24 小时总额。订单是键按字典序排列、紧凑分隔的 action JSON，经 keccak256 哈希后由 EVM 私钥签名：{r, s, v}，其中 v 规范化为 27 或 28。数量按缓存 meta 里的币种 szDecimals 舍入，nonce 用毫秒时间戳、同毫秒递增，市价单用 IOC 并带 ±5% 滑点保护价。',
          },
          {
            type: 'bullets',
            items: [
              'clearinghouseState positions are nested under assetPositions[].position; the parser filters zero sizes and preserves long and short directions.',
              'Hyperliquid has no native trigger orders: stop_market, stop_limit and take_profit return explicit errors instead of masquerading as limit orders.',
              'Without HYPERLIQUID_PRIVATE_KEY the executor simulates fills at allMids mark price; nonce is monotonic and cancel requests are {type: "cancel", cancels: [{coin, oid}]}.',
              'DEX executors reject futures with a clear "spot only" error, except Hyperliquid which supports perpetuals.',
            ],
            itemsZh: [
              'clearinghouseState 的持仓嵌在 assetPositions[].position 下；解析器过滤数量为零的项，并保留多空方向。',
              'Hyperliquid 没有原生条件单：stop_market、stop_limit、take_profit 会明确报错，而不是伪装成限价单成交。',
              '未配置 HYPERLIQUID_PRIVATE_KEY 时执行器按 allMids 标记价模拟成交；nonce 单调递增，撤单请求为 {type: "cancel", cancels: [{coin, oid}]}。',
              'DEX 执行器对合约请求返回明确的“仅支持现货”错误，Hyperliquid 例外，它支持永续合约。',
            ],
          },
        ],
      },
      {
        title: 'Extending the Exchange Layer and Its Limits',
        titleZh: '交易所层的扩展方式与边界',
        blocks: [
          {
            type: 'bullets',
            items: [
              'New ccxt CEX: add an ExchangeInfo entry in registry.py and the required environment keys; CcxtConnector and CcxtExecutor reuse it.',
              'New native CEX or DEX: implement the connector and executor abstract methods, then register both classes in registry.py.',
              'Current limits: DEX venues poll REST instead of streaming; Robinhood Chain multicore feed currently falls back to synthetic data; trigger order support is venue-specific rather than normalized; live DEX orders depend on optional Python packages and real chain funds.',
              'Never treat simulation fills as evidence of live fill quality: slippage, gas, failures and partial leg execution only appear with real venue connectivity.',
            ],
            itemsZh: [
              '新增 ccxt 中心化场所：在 registry.py 的 ExchangeInfo 加一条并补上环境变量键，CcxtConnector 与 CcxtExecutor 会直接复用。',
              '新增原生的中心化或去中心化场所：实现连接器与执行器的抽象方法，再把两个类注册进 registry.py。',
              '当前边界：DEX 场所靠 REST 轮询而非流式推送；Robinhood Chain 的多核行情目前回退为合成数据；条件单支持是场所特性而非统一抽象；真实 DEX 下单依赖可选 Python 包与链上资金。',
              '不要把模拟成交当作真实成交质量的证据：滑点、gas、失败与部分成交只在真实连接下才会出现。',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-strategies',
    title: 'Inside the Trading Machine: Strategies and the Signal Contract',
    titleZh: '量化交易系统拆解：策略引擎与统一信号契约',
    excerpt:
      'Every strategy receives one kline and returns one of five actions. Inside that narrow contract sit three breakout and trend rules, a grid and a mean-reversion pair, two LLM-conditioned strategies and one event-driven news strategy, all fed by 29 indicators and composable algorithm profiles.',
    excerptZh:
      '每个策略接收一根 K 线，返回五种动作之一。在这个窄契约里，放着三个突破与趋势策略、网格与均值回归一对、两个 LLM 条件策略与一个事件驱动新闻策略，背后是 29 个技术指标与可组合的算法组合。',
    date: '2026-12',
    tags: ['Strategies', 'Signals', 'Indicators', 'Algorithm Engine'],
    category: 'quant-trading',
    readTime: '11 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/strategy-taxonomy.svg',
    sections: [
      {
        title: 'The Strategy Contract: One Kline, One Signal',
        titleZh: '策略契约：一根 K 线对应一个信号',
        blocks: [
          {
            type: 'paragraph',
            text: 'Every strategy inherits BaseStrategy and implements a synchronous on_kline(kline) method. The return value is a Signal dataclass with action, strength, price, reason, order_type, sl_price, tp_price and quantity_pct. The action vocabulary is closed: buy, sell, close_long, close_short and hold. Position state such as side, entry price, entry time, quantity, trade count and win count lives in PositionInfo and is updated by update_position, which averages entry price on adds instead of overwriting it.',
            textZh:
              '所有策略继承 BaseStrategy，并实现同步方法 on_kline(kline)。返回值是 Signal 数据类，包含 action、strength、price、reason、order_type、sl_price、tp_price 与 quantity_pct。动作词汇是封闭的：buy、sell、close_long、close_short、hold。方向、开仓价、开仓时间、数量、成交数、盈利数等持仓状态放在 PositionInfo 里，由 update_position 维护，加仓时按加权平均更新开仓价而不是直接覆盖。',
          },
          {
            type: 'bullets',
            items: [
              'The registry maps eight type IDs to classes and exposes create_strategy(strategy_type, strategy_id, params, market_type), which also sets the market type on the instance.',
              'supported_markets declares whether a strategy runs on spot, futures or both; many are both, mean_reversion is spot only.',
              'Params merge over default_params, and update_params only accepts keys that already exist in defaults, preventing arbitrary state injection.',
              'Being synchronous is deliberate: the same method runs inside the live event loop and inside the per-bar backtest without an async bridge.',
            ],
            itemsZh: [
              '注册表把 8 个类型 ID 映射到类，并提供 create_strategy(strategy_type, strategy_id, params, market_type)，它同时设置实例的市场类型。',
              'supported_markets 声明策略适用于现货、合约或两者；多数两者皆可，均值回归只支持现货。',
              '参数在 default_params 之上合并，update_params 只接受默认参数里已有的键，避免塞入任意状态。',
              '同步是刻意的设计：同一方法既在实时事件循环里运行，也在逐根回测里运行，不需要异步桥接。',
            ],
          },
        ],
      },
      {
        title: 'The Strategy Catalog',
        titleZh: '策略目录与各自职责',
        blocks: [
          {
            type: 'bullets',
            items: [
              'volume_surge: a three-factor z-score burst detector on price, volume and volume acceleration, with a volume surge gate and stop-loss and take-profit exits.',
              'momentum: breakout of the recent N-bar high or low with trend following; spot can only go long, futures can open shorts.',
              'macd_rsi: MACD golden or death cross confirmed by an RSI regime filter so entries are not taken into exhausted extremes.',
              'grid: equal-spaced levels inside a configured price range; buys on downward crossings and sells on upward crossings to harvest oscillation.',
              'mean_reversion: fade moves deviating more than N standard deviations from the moving average, expecting reversion; spot only.',
              'llm_martingale: controlled martingale adds gated by trend, volume and RSI, capped by max steps, cooldown, total position percentage and trend-reversal exits.',
              'llm_chase_reversal: trades reversal points identified through a special_condition flag returned by the forecast layer, with filters to avoid chasing strength.',
              'news_sentiment: consumes injected breaking news events, requires importance and absolute sentiment above thresholds, applies a trend filter, decays stale events and exits early on opposite extreme news.',
            ],
            itemsZh: [
              'volume_surge：对价格、成交量与成交量加速度做三因子 Z-Score 突发放大检测，带成交量倍数闸门以及止损止盈退出。',
              'momentum：突破近 N 周期高点或低点并顺势跟随；现货只能做多，合约可以开空。',
              'macd_rsi：MACD 金叉或死叉必须通过 RSI 区间过滤，避免在动能耗尽时入场。',
              'grid：在设定价格区间内布置等距网格，下穿网格线买入、上穿卖出，捕捉震荡差价。',
              'mean_reversion：当价格偏离均线超过 N 倍标准差时反向入场，等待回归；仅支持现货。',
              'llm_martingale：受趋势、成交量与 RSI 约束的受控马丁加仓，受最大层数、冷却 K 线、总仓位比例与趋势反转退出限制。',
              'llm_chase_reversal：利用预测层返回的 special_condition 标记识别反转点追入，并加过滤避免追在动能的末端。',
              'news_sentiment：消费注入的突发新闻事件，要求重要度与情绪绝对值同时过阈值，叠加趋势过滤，事件会随时间衰减，并在反向极端新闻出现时提前离场。',
            ],
          },
        ],
      },
      {
        title: 'Inside the Volume Surge Strategy',
        titleZh: '量价突变策略的完整公式',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/volume-surge.svg',
              alt: 'Volume surge three z-score factors with weights 0.3, 0.4, 0.3, combined formula, surge gate and threshold zones',
              altZh: '量价突变三因子 Z-Score 权重 0.3、0.4、0.3，合成公式、成交量闸门与阈值分区',
              caption: 'Price stretch, abnormal volume and volume acceleration are combined after a clamp that stops one tiny previous bar from dominating the score.',
              captionZh: '价格偏离、异常成交量与成交量加速度先做限幅再加权，避免上一根极小成交量把总分拉爆。',
            },
          },
          {
            type: 'paragraph',
            text: 'Volume Surge is the flagship strategy of the repository, so it deserves the full formula. With a default lookback of 20 bars, price_z is (close minus SMA of close) over standard deviation of close; volume_z uses the same shape on volume; volume_delta is the relative change of volume, clamped to [-1, 5] so a tiny previous bar cannot produce a huge ratio, then multiplied by 10 inside the score. The weighted combination is 0.3 times price_z plus 0.4 times volume_z plus 0.3 times the scaled delta. Entry additionally requires volume ratio versus SMA to be at least volume_surge_min, 1.5 by default.',
            textZh:
              '量价突变是仓库里的旗舰策略，值得把公式讲完整。默认回看 20 根 K 线：price_z 是收盘价减收盘均线再除以收盘标准差；volume_z 对成交量做同样处理；volume_delta 是成交量的相对变化，先限幅到 [-1, 5]，防止上一根成交量极小导致比值爆炸，再在总分里乘以 10。加权组合为 0.3 乘 price_z 加 0.4 乘 volume_z 加 0.3 乘放大后的变化率。入场还要求当前成交量相对均量至少达到 volume_surge_min，默认 1.5。',
          },
          {
            type: 'bullets',
            items: [
              'Long entry: surge gate passes and signal_value ≥ entry_threshold, default 2.0, returns buy with stop-loss 2% and take-profit 5%.',
              'Bearish burst: on futures it returns sell; on spot it returns close_long instead of attempting a short.',
              'Strength is min(abs(signal_value) / entry_threshold, 1), giving downstream sizing a normalized confidence.',
              'Exit inside a position: stop-loss or take-profit is checked first, and opposite signal conditions can close the position.',
            ],
            itemsZh: [
              '做多入场：成交量闸门通过且 signal_value 大于等于 entry_threshold（默认 2.0），返回 buy，并带 2% 止损与 5% 止盈。',
              '看空突变：合约模式返回 sell；现货模式返回 close_long，而不是尝试做空。',
              '强度为 min(|signal_value| / entry_threshold, 1)，给下游仓位计算一个归一化置信度。',
              '持仓退出：先检查止损止盈，反向信号条件也可以平仓。',
            ],
          },
        ],
      },
      {
        title: 'Indicator Library and Algorithm Profiles',
        titleZh: '指标库与算法组合',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/algo-engine.svg',
              alt: 'AlgorithmEngine pipeline from kline through selected indicators, features, model, strategy and fusion to ExecutionResult, plus profile and registry counts',
              altZh: 'AlgorithmEngine 从 K 线经选定指标、特征、模型、策略与融合到 ExecutionResult 的管线，附组合配置与注册表数量',
              caption: 'Profiles compose 8 strategies, 29 indicators and 3 model keys into one per-bar pipeline. The engine returns a Signal and never places orders itself.',
              captionZh: '组合配置把 8 个策略、29 个指标、3 个模型键编排成逐根 K 线管线。引擎只返回 Signal，自己从不下单。',
            },
          },
          {
            type: 'paragraph',
            text: 'Alongside strategies, the repository implements 29 technical indicators in five families: seven overlap averages, ten momentum oscillators, five volatility channels, four trend measures and three volume tools. The AlgorithmRegistry merges them with the eight strategies and three model keys (DeepSeek or OpenAI compatible LLM, Jev typed judgment and Hybrid) into 40 registered algorithms. A live AlgorithmProfile picks one strategy_key, a list of indicator_keys, an optional model_key, params and market_type. On each bar AlgorithmEngine runs the selected stages and returns an ExecutionResult containing signal, indicator values, model prediction, elapsed_ms, profile name and errors. PUT /api/v1/algorithms/profile hot-swaps the profile without restart.',
            textZh:
              '除策略外，仓库实现了 5 类共 29 个技术指标：7 个均线类、10 个动量类、5 个波动通道类、4 个趋势类和 3 个量能类。AlgorithmRegistry 把它们与 8 个策略、3 个模型键（DeepSeek 或 OpenAI 兼容 LLM、Jev 类型化判决、Hybrid）合并成 40 个注册算法。实时 AlgorithmProfile 选定一个 strategy_key、一组 indicator_keys、可选 model_key、参数与 market_type。每根 K 线到达时 AlgorithmEngine 运行选中的阶段，返回 ExecutionResult，包含 signal、指标值、模型预测、耗时、组合名称与错误列表。PUT /api/v1/algorithms/profile 可以在不重启的情况下热切换组合。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-algorithms.png',
              alt: 'Algorithms page: profile editor with strategy and model selectors, indicator chips, 8 strategies, 29 indicators, execution engine and AI model manager',
              altZh: '算法页：带策略与模型选择器、指标标签的组合编辑器，8 个策略、29 个指标、执行引擎与 AI 模型管理',
              caption: 'The algorithms route edits the active profile, shows the 40-entry registry and lists whether DeepSeek, Jev and Hybrid are loaded.',
              captionZh: '算法路由用于编辑当前组合，展示 40 项算法注册表，并显示 DeepSeek、Jev、Hybrid 是否已加载。',
            },
          },
        ],
      },
      {
        title: 'LLM-Conditioned Strategies and Guardrails',
        titleZh: 'LLM 条件策略与安全护栏',
        blocks: [
          {
            type: 'paragraph',
            text: 'The names llm_martingale and llm_chase_reversal could suggest that on_kline calls a model, but it does not: the interface is synchronous and lives on the hot path. These strategies keep a local, deterministic decision line from price trend, volume and RSI, and accept an external forecast refresh injected by the backend every llm_refresh_bars bars; when no LLM is configured they follow the same fallback direction as the statistical predictor. Martingale adds require a drawdown gate, cooldown bars and trend agreement, and stop at max_martingale_steps with a max_total_position_pct cap of 65% and a hard trend-reversal exit. Chase reversal only acts when the forecast layer reports a meaningful reversal condition.',
            textZh:
              'llm_martingale 与 llm_chase_reversal 的名字容易让人以为 on_kline 里直接调用了模型，其实没有：接口是同步的，而且位于热路径上。这两个策略用价格趋势、成交量与 RSI 维持一条本地确定性决策主线，同时接受后端每 llm_refresh_bars 根 K 线注入一次的外部预测；没有配置 LLM 时，它们跟随与统计预测器一致的降级方向。马丁加仓必须经过回撤门槛、冷却 K 线与趋势一致检查，最多加到 max_martingale_steps 层，总仓位不超过 65%，趋势反转时强制退出。追入策略只在预测层给出有意义的反转条件时行动。',
          },
          {
            type: 'quote',
            text: 'A model that sits on the hot path must never be a single point of failure. The strategies stay deterministic first; external forecasts are optional context with an explicit confidence floor.',
            textZh: '身处热路径的模型绝不能成为单点故障。策略首先保持确定性；外部预测只是带明确置信度门槛的可选上下文。',
          },
        ],
      },
      {
        title: 'Adding and Validating a New Strategy',
        titleZh: '新增策略与验证流程',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Create a file under core/strategies, inherit BaseStrategy and implement name, description, default_params, supported_markets and on_kline.',
              'Register the class in STRATEGY_REGISTRY; STRATEGY_META picks up metadata from class_meta automatically.',
              'Add or re-run test_signal_vocab.py so the new strategy is checked to return only valid actions on sample bars.',
              'Run backtest and walk-forward through the REST API or quant-cli to validate parameters before trusting the defaults.',
              'Remember the defaults are illustrative starting points, not proof of edge. Different regimes, fees and slippage can flip the conclusion.',
            ],
            itemsZh: [
              '在 core/strategies 下新建文件，继承 BaseStrategy，实现 name、description、default_params、supported_markets 与 on_kline。',
              '把类注册进 STRATEGY_REGISTRY；STRATEGY_META 会自动通过 class_meta 收集元数据。',
              '补充或重跑 test_signal_vocab.py，确保新策略在样本 K 线上只返回合法动作。',
              '通过 REST API 或 quant-cli 跑回测与滚动验证，确认参数后再信任默认值。',
              '记住默认参数只是示例起点，不是有超额收益的证明。不同市场状态、手续费与滑点都可能把结论反过来。',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-execution',
    title: 'Inside the Trading Machine: Signals, Execution and Risk Control',
    titleZh: '量化交易系统拆解：信号执行、风控与合约',
    excerpt:
      'A strategy never touches an exchange. The live path is smaller than the old design docs suggest: main.py calls the selected exchange executor, updates strategy state and logs, while RiskManager provides rule methods and live config that are not yet enforced before orders. The same five signal verbs still handle spot and USDⓈ-M futures without forking strategy logic.',
    excerptZh:
      '策略从不直接碰交易所。实时路径比旧设计文档更小：main.py 调用选中的交易所执行器、更新策略状态并写日志，RiskManager 提供规则方法与实时配置，但下单前尚未强制执行。同一套五动词信号仍然在不让策略逻辑分叉的前提下处理现货与 USDⓈ-M 合约。',
    date: '2026-12',
    tags: ['Execution', 'Risk Manager', 'Futures', 'Order Lifecycle'],
    category: 'quant-trading',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/order-lifecycle.svg',
    sections: [
      {
        title: 'The Live Signal Handler and Order Path',
        titleZh: '实时信号处理与下单路径',
        blocks: [
          {
            type: 'paragraph',
            text: 'The trading path is deliberately small, and the code is more honest than the older design docs. There is no separate pre-trade façade: core/trading/executor.py is now a compatibility shim that re-exports the singleton ExchangeExecutor from the exchange package, while the real orchestration lives in the FastAPI kline handler in main.py. On a non-hold signal that handler calls executor.execute_signal, updates the strategy position from the fill, records PnL in RiskManager, saves the Order and execution log asynchronously, and logs the decision. Manual orders through POST /api/v1/orders call create_order directly and save the resulting Order.',
            textZh:
              '交易路径刻意做得很小，代码比旧设计文档更诚实。这里没有一个独立的交易前门面：core/trading/executor.py 现在是兼容 shim，从 exchange 包重新导出单例 ExchangeExecutor，真正的编排位于 main.py 的 FastAPI K 线回调里。收到非 hold 信号时，回调调用 executor.execute_signal，用成交结果更新策略持仓，在 RiskManager 记录盈亏，异步保存 Order 与执行日志，并写入策略决策日志。经 POST /api/v1/orders 的手动下单直接调用 create_order 并保存返回的 Order。',
          },
          {
            type: 'bullets',
            items: [
              'execute_signal handles the five verbs: buy and sell open or add, close_long and close_short reduce, hold is a no-op; Binance sets futures leverage before routing.',
              'create_order builds an Order, routes to simulation or the venue REST API, and returns an ExecutionResult; main.py, not the executor, persists the order row.',
              'cancel_order, get_orders, get_positions and get_account forward to the active venue with the same uniform contract.',
              'Order state is mapped by registry.map_order_status so venue-specific strings collapse into pending, open, filled, cancelled or rejected.',
              'Known gap: documentation describes pre-trade risk checks and Position/Trade row updates inside a TradeExecutor façade. In the current code, risk checks are not called on the execute_signal path, and positions stay in memory instead of being written to the positions table.',
            ],
            itemsZh: [
              'execute_signal 处理五个动词：buy 与 sell 开仓或加仓，close_long 与 close_short 减仓，hold 不操作；Binance 在路由前会先设置合约杠杆。',
              'create_order 构造 Order，按配置走模拟或场所 REST 接口并返回 ExecutionResult；写入订单行的是 main.py 而不是执行器。',
              'cancel_order、get_orders、get_positions 与 get_account 用同一份契约转发给当前场所。',
              '订单状态由 registry.map_order_status 映射，各场所自己的状态串最终归入 pending、open、filled、cancelled、rejected。',
              '已知缺口：文档描述 TradeExecutor 门面内做交易前风控与 Position、Trade 入库。当前代码里 execute_signal 路径没有调用风控检查，持仓也留在内存而没有写入 positions 表。',
            ],
          },
        ],
      },
      {
        title: 'RiskManager: Rules and Live Configuration',
        titleZh: 'RiskManager：风控规则与实时配置',
        blocks: [
          {
            type: 'paragraph',
            text: 'RiskManager exists and carries useful conservative rules, but today it is a rule library plus a post-fill PnL recorder rather than an enforced gate. Its methods can limit open positions to 5, cap a single position value at $5,000, block entries after a 15% drawdown from peak equity or a $500 net daily loss over a rolling 24-hour window, cap leverage at 5, and suggest a 2% default stop. Position sizing uses fixed fractional risk: quantity equals capital times risk_pct divided by stop-loss percentage and price, capped by max position value over price; futures mode also checks that required margin fits available capital. The live path currently calls record_trade_pnl after successful fills and exposes state through GET /api/v1/risk; can_open_position and sizing helpers are available for wiring but are not invoked before orders are sent.',
            textZh:
              'RiskManager 已经存在，也带了偏保守的实用规则，但今天它是规则库加成交后的盈亏记录器，而不是被强制执行的风控闸门。它的方法可以把同时持仓限制在 5 个，单仓价值上限 5,000 美元，从权益峰值回撤达到 15% 或滚动 24 小时净亏损达到 500 美元时阻止新开仓，杠杆上限 5 倍，并给出 2% 的默认止损建议。仓位计算采用固定比例风险：数量等于资金乘风险比例除以止损百分比与价格，再用最大仓位价值除以价格封顶；合约模式还会检查所需保证金是否装得下可用资金。当前实时路径只在成功成交后调用 record_trade_pnl，并通过 GET /api/v1/risk 暴露状态；can_open_position 与仓位辅助方法可以接线，但下单前尚未调用。',
          },
          {
            type: 'bullets',
            items: [
              'Daily loss uses net profit and loss across the window, not the sum of losing trades alone, so a profitable day with one large loss is not wrongly blocked.',
              'Peak equity starts at zero until update_equity injects real account equity, avoiding a fictitious peak that makes drawdown checks meaningless on small accounts.',
              'Leverage never multiplies quantity: the stop-out loss stays at capital times risk percentage; leverage only scales notional and margin requirements.',
              'Parameters can be adjusted live through PUT /api/v1/risk/config; the update is in memory and resets on restart.',
            ],
            itemsZh: [
              '日亏损用窗口内净盈亏计算，而不是只累加亏损单，因此盈利日里出现一笔大亏也不会被错误拦截。',
              '峰值权益初始为零，等 update_equity 注入真实账户权益后才开始追踪，避免虚构峰值让小资金账户的回撤检查失效。',
              '杠杆不会乘到数量上：止损亏损仍等于资金乘风险比例；杠杆只放大名义敞口与保证金需求。',
              '参数可通过 PUT /api/v1/risk/config 实时调整；更新只存在于内存，重启后恢复默认。',
            ],
          },
        ],
      },
      {
        title: 'Signal Verbs and Order Routing',
        titleZh: '信号动词与订单路由',
        blocks: [
          {
            type: 'paragraph',
            text: 'The five signal verbs collapse to a small routing table. buy creates a BUY order with reduce_only false; sell creates a SELL order with reduce_only false; close_long creates a SELL with reduce_only true; close_short creates a BUY with reduce_only true; hold returns immediately. Each venue executor interprets the same table in its own dialect. Binance maps reduce_only to reduceOnly=true and passes positionSide only in hedge mode; ccxt passes reduceOnly through its unified create_order; DEX executors convert buy or sell into swap directions and reject unsupported operations.',
            textZh:
              '五个信号动词压缩成一张很小的路由表。buy 创建 reduce_only 为假的买单；sell 创建 reduce_only 为假的卖单；close_long 创建 reduce_only 为真的卖单；close_short 创建 reduce_only 为真的买单；hold 直接返回。各场所执行器用各自的方言解释同一张表：Binance 把 reduce_only 映射为 reduceOnly=true，且只在双向持仓模式下传 positionSide；ccxt 通过统一的 create_order 透传 reduceOnly；DEX 执行器把买卖转换成兑换方向并拒绝不支持的操作。',
          },
          {
            type: 'quote',
            text: 'The strategy never touches an exchange. It returns a verb, and the selected ExchangeExecutor decides what that verb means on each venue.',
            textZh: '策略从不接触交易所。它只返回一个动词，由选中的 ExchangeExecutor 决定这个动词在每个场所意味着什么。',
          },
        ],
      },
      {
        title: 'Futures Support Without Branching Strategies',
        titleZh: '在不分叉策略的前提下支持合约',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/risk-futures.svg',
              alt: 'Spot versus USDⓈ-M futures comparison, hedge mode LONG and SHORT legs with reduceOnly closes, risk formula and futures order path',
              altZh: '现货与 USDⓈ-M 合约对比、双向持仓多空两腿与 reduceOnly 平仓、风控公式与合约下单路径',
              caption: 'Hedge mode maps LONG and SHORT legs onto positionSide, with reduceOnly closes. Stop-loss and take-profit prices are recorded on the Order; placing real trigger orders remains venue-specific.',
              captionZh: '双向持仓把多空两腿映射到 positionSide，平仓用 reduceOnly。止损止盈价格记录在 Order 上；真正挂出条件单仍是场所相关能力。',
            },
          },
          {
            type: 'paragraph',
            text: 'FuturesManager wraps the Binance USDⓈ-M administrative surface: set_leverage from 1x to 125x, set_margin_type for ISOLATED or CROSSED, set_position_mode for dual-side or one-way accounts, plus funding rate, mark price and position risk queries. The critical detail is that positionSide is sent only when the account is in hedge mode; one-way mode rejects it with Binance error -4059, so the executor tracks dual_side and passes LONG or SHORT for opens and closes accordingly. Stop-loss and take-profit prices are passed on entry and recorded on the Order object; placing actual trigger orders is not yet uniform across venues. The same five-verb strategy signal works for both spot and futures.',
            textZh:
              'FuturesManager 封装 Binance USDⓈ-M 的管理接口：1 到 125 倍 set_leverage、ISOLATED 或 CROSSED 的 set_margin_type、双向或单向的 set_position_mode，以及资金费率、标记价格与持仓风险查询。关键细节是 positionSide 只在双向持仓模式发送；单向模式会收到 Binance 错误 -4059，所以执行器跟踪 dual_side，开平仓按需传 LONG 或 SHORT。止损止盈随开仓传入并记录在 Order 对象上；真正挂出条件单尚未在所有场所统一。同一套五动词信号同时适用于现货与合约。',
          },
        ],
      },
      {
        title: 'Venue Differences and Unsupported Operations',
        titleZh: '各场所差异与不支持的操作',
        blocks: [
          {
            type: 'bullets',
            items: [
              'DEX executors perform swaps, cannot cancel, reject futures with an explicit error, and report account value from wallet balances; Hyperliquid is the exception with signed perpetual orders.',
              'Hyperliquid does not support native trigger orders, so stop_market, stop_limit and take_profit return an error rather than pretending to be limit orders.',
              'Simulation modes differ in fidelity: ccxt and DEX simulation uses synthetic fills from mark prices; it is a development convenience, not a fill simulator.',
              'Order status strings are normalized, but fill accounting still depends on venue responses and periodic position queries.',
            ],
            itemsZh: [
              'DEX 执行器执行兑换、无法撤单、对合约请求明确拒绝，并从钱包余额报告账户价值；Hyperliquid 例外，支持签名永续订单。',
              'Hyperliquid 不支持原生条件单，因此 stop_market、stop_limit、take_profit 返回错误，而不是伪装成限价单。',
              '模拟模式的真实度各不相同：ccxt 与 DEX 按标记价合成成交，它是开发便利，不是成交质量模拟器。',
              '订单状态字符串做了统一，但成交核算仍依赖场所响应与周期性持仓查询。',
            ],
          },
        ],
      },
      {
        title: 'What the Execution Layer Leaves Out',
        titleZh: '执行层尚未覆盖的部分',
        blocks: [
          {
            type: 'paragraph',
            text: 'It is worth stating the boundary plainly. RiskManager rules are in-process helpers, and in the current code they are not enforced before execute_signal sends an order; wiring can_open_position and position sizing into the kline handler is an obvious next step. Even when wired, it would not replace exchange-side risk limits: it cannot stop a fast market from gapping through a stop, cannot enforce funding costs, cannot reconcile partial fills on its own, and the REST API still has no user authentication layer. The defaults point at testnet, credentials live in environment variables, and DEX private keys are never stored in the database. Treat the current risk module as a toolbox and dashboard state, not a seatbelt already buckled.',
            textZh:
              '这里把边界讲清楚。RiskManager 的规则是进程内辅助方法，在当前代码里 execute_signal 发单前并没有强制执行它们；把 can_open_position 与仓位计算接进 K 线回调查是明显的下一步。即使接上，它也不能替代交易所侧风控：无法阻止快速行情跳空穿过止损，无法管控资金费率，不能独自对账部分成交，REST API 也没有用户鉴权层。默认配置指向测试网，凭证只从环境变量读取，DEX 私钥从不写入数据库。请把当前风控模块当作工具箱与仪表盘状态，而不是已经系好的安全带。',
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-intelligence',
    title: 'Inside the Trading Machine: LLM Forecasts, News and Black Swan Detection',
    titleZh: '量化交易系统拆解：LLM 预测、新闻情报与黑天鹅检测',
    excerpt:
      'Three intelligence streams sit beside the rule strategies: an LLM forecast that degrades cleanly, a nine-adapter news desk that scores sentiment and key figures, and a black swan detector that raises an arbitrage radar from five signals into one weighted decision.',
    excerptZh:
      '规则策略旁边有三条智能支线：一个会优雅降级的 LLM 预测器、一个带九个适配器并能给情绪和关键人物打分的新闻台，以及一个把压力信号升级成套利雷达的黑天鹅检测器。最后它们汇入一个加权决策。',
    date: '2026-12',
    tags: ['LLM', 'Sentiment', 'Arbitrage', 'News', 'Intelligence'],
    category: 'quant-trading',
    readTime: '11 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/intelligence-stack.svg',
    sections: [
      {
        title: 'How the Intelligence Layer Is Organized',
        titleZh: '智能层的组织方式',
        blocks: [
          {
            type: 'paragraph',
            text: 'The intelligence layer never replaces the rule strategies; it feeds them context and adds one independent monitoring path. LLM Predictor turns klines into features, prompts a compatible chat model and normalizes the answer into direction, confidence, strength and special_condition, with a statistical fallback. WebSearch pulls nine news and data adapters into a deduplicated store, scores sentiment and importance, aggregates by symbol and supports a market impact analyzer. The arbitrage package watches a DEX and a CEX price for SOL, detects stress regimes and computes fee-aware two-leg opportunities.',
            textZh:
              '智能层从不替代规则策略；它给策略提供上下文，并增加一条独立监控路径。LLM 预测器把 K 线转成特征，向兼容的对话模型发提示词，再把结果归一化成方向、置信度、强度与特殊市场条件，并带统计降级。WebSearch 把九个新闻与数据适配器拉进带去重的存储，给情绪和重要度打分，按标的聚合，并提供市场影响分析。套利包同时盯 SOL 的 DEX 与 CEX 价格，识别压力状态并计算扣除费用后的双腿机会。',
          },
        ],
      },
      {
        title: 'LLM Forecasting and Graceful Fallbacks',
        titleZh: 'LLM 预测与优雅降级',
        blocks: [
          {
            type: 'paragraph',
            text: 'The forecast path is straightforward: FeatureExtractor turns a kline array into trends, volatility, momentum, volume ratios and candle patterns; PromptBuilder writes a system prompt plus a user message asking for strict JSON with direction, confidence, reasoning, special_condition and suggested_action; LLMPredictor sends that to an OpenAI compatible /v1/chat/completions endpoint with a configurable model and temperature. The returned PredictionResult carries direction (up, down or sideways), normalized action, confidence, strength from -1 to 1, reasoning, special_condition and a mode field that says llm or fallback.',
            textZh:
              '预测路径很直接：FeatureExtractor 把 K 线数组提取成趋势、波动率、动量、量比与 K 线形态；PromptBuilder 写系统提示词加用户消息，要求模型返回严格 JSON，字段包括 direction、confidence、reasoning、special_condition 与 suggested_action；LLMPredictor 把它发往 OpenAI 兼容的 /v1/chat/completions 接口，模型与温度可配置。返回的 PredictionResult 带方向（up、down 或 sideways）、归一化动作、置信度、-1 到 1 的强度、推理文本、特殊市场条件，以及标明 llm 还是 fallback 的 mode 字段。',
          },
          {
            type: 'bullets',
            items: [
              'JevPredictor calls a typed System One judgment API with a state string and typed questions, maps a five-level score to confidence 0.1 to 0.9, and falls back on errors or missing JEV_API_KEY.',
              'HybridPredictor calls LLM and Jev in parallel: Jev sets direction, confidence and strength, DeepSeek supplies reasoning, and disagreement multiplies confidence by 0.7; if either fails the other wins.',
              'ModelManager lazily loads the three keys (deepseek, jev, hybrid) and exposes reload, unload and config updates through the algorithms API.',
              'Every prediction includes its mode, so downstream logs and the terminal can tell a real model answer from a statistical fallback.',
            ],
            itemsZh: [
              'JevPredictor 把 state 文本与类型化问题发给判决 API，把五档评分映射到 0.1 至 0.9 的置信度，出错或缺少 JEV_API_KEY 时自动降级。',
              'HybridPredictor 并行调用 LLM 与 Jev：方向、置信度、强度以 Jev 为准，推理文本取自 DeepSeek，方向不一致时置信度乘 0.7；任一方失败就用另一方。',
              'ModelManager 懒加载三个模型键（deepseek、jev、hybrid），通过算法接口提供重载、卸载与配置更新。',
              '每次预测都带 mode，因此下游日志与终端能区分真实模型回答与统计降级。',
            ],
          },
        ],
      },
      {
        title: 'Signal Fusion with LLM and News Scores',
        titleZh: 'LLM 与新闻信号的加权融合',
        blocks: [
          {
            type: 'paragraph',
            text: 'LLM and news scores meet a base strategy signal through one linear formula. With weights w_llm and w_news, w_base becomes one minus their sum; if the weights exceed one, all three are re-normalized to sum to one. The fused value is w_base times base_signal plus w_llm times llm.strength plus w_news times news_sentiment, then clamped to [-1, 1]. Defaults are 0.2 for LLM, 0.15 for news and a boost_threshold of 0.8 for position boosts. For a base signal of 0.8, an LLM strength of 0.5 and a news score of 0.2, the fused score is 0.65 times 0.8 plus 0.2 times 0.5 plus 0.15 times 0.2, which is 0.65.',
            textZh:
              'LLM 与新闻分数通过一条线性公式与基础策略信号会合。权重为 w_llm 与 w_news 时，w_base 等于一减去两者之和；若两者之和超过一，则三项按比例重新归一。融合值等于 w_base 乘 base_signal 加 w_llm 乘 llm.strength 加 w_news 乘 news_sentiment，再钳到 [-1, 1]。默认 LLM 权重 0.2、新闻权重 0.15、仓位增强阈值 boost_threshold 0.8。若基础信号 0.8、LLM 强度 0.5、新闻情绪 0.2，融合结果为 0.65 乘 0.8 加 0.2 乘 0.5 加 0.15 乘 0.2，等于 0.65。',
          },
          {
            type: 'paragraph',
            text: 'The weights and thresholds are live settings, not build constants. GET and PUT on /api/v1/llm/integration/config read and update llm_weight, news_weight and boost_threshold at runtime, and the settings page exposes them as sliders. Position boost only fires when prediction confidence is above boost_threshold; otherwise the fused value still shifts strength and sizing but does not double an entry.',
            textZh:
              '权重与阈值是运行时设置，不是编译期常量。GET 与 PUT /api/v1/llm/integration/config 在运行时读写 llm_weight、news_weight 与 boost_threshold，设置页用滑块展示它们。只有当预测置信度超过 boost_threshold 才会触发仓位增强；否则融合值仍会影响强度与仓位，但不会把入场翻倍。',
          },
        ],
      },
      {
        title: 'The News Desk and Source Adapters',
        titleZh: '新闻情报台与多源适配器',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-news.png',
              alt: 'News page with BTCUSDT sentiment center, 24h timeline and importance distribution on the left and a live news feed with sentiment badges on the right',
              altZh: '新闻页：左侧 BTCUSDT 情绪中心、24 小时时间线与重要度分布，右侧带情绪标签的实时新闻流',
              caption: 'The news route pairs a sentiment panel with a live feed; each item carries source, symbol tags, sentiment score and importance.',
              captionZh: '新闻路由把情绪面板与实时流并排展示；每条都带来源、标的标签、情绪分与重要度。',
            },
          },
          {
            type: 'paragraph',
            text: 'Nine source adapters feed the news store: RSS bundling CoinDesk, Cointelegraph, The Block, Decrypt and Bitcoinist; Binance announcements; NewsAPI; CryptoPanic; Reddit; X API v2; the Fear and Greed Index; Whale Alert; and CoinGlass funding rates. RSS, Binance announcements and Fear and Greed need no key, so the desk works out of the box. An APScheduler instance registers each source at its own interval, from 120 seconds for RSS and Binance announcements up to 600 seconds for Fear and Greed, Whale Alert and CoinGlass. Results enter news_items where the unique URL column deduplicates across sources.',
            textZh:
              '九个适配器向新闻库供数：聚合 CoinDesk、Cointelegraph、The Block、Decrypt、Bitcoinist 的 RSS、Binance 官方公告、NewsAPI、CryptoPanic、Reddit、X API v2、恐慌贪婪指数、Whale Alert 与 CoinGlass 资金费率。RSS、Binance 公告与恐慌贪婪指数无需 Key，所以新闻台开箱可用。APScheduler 按各自间隔注册每个源，RSS 与 Binance 公告为 120 秒，恐慌贪婪、Whale Alert 与 CoinGlass 为 600 秒。结果写入 news_items，唯一 URL 列在数据库层完成跨源去重。',
          },
          {
            type: 'bullets',
            items: [
              'SentimentScorer works in LLM mode when an LLM key exists and in keyword mode otherwise; output is score -1 to 1, label bullish/bearish/neutral and importance 0 to 1.',
              'Source-specific heuristics shape raw scores: CryptoPanic votes, Reddit upvote ratios, X engagement, Fear and Greed rescaled from 0-100 to -1..1, Whale Alert exchange flows (+0.4 outflows, -0.4 inflows) and coinGlass funding rates inverted and capped.',
              'KeyFigures tracks politicians, regulators and executives by aliases and handles; a mention raises importance by market_weight but never flips sentiment direction.',
              'The impact analyzer at GET /api/v1/intel/impact aggregates a window into direction, impact_score, confidence, time_horizon, drivers, key_figures, per-symbol impacts, risks and summary, using deterministic weighting when no LLM is configured.',
              'POST /api/v1/intel/ingest accepts external intelligence pushes only with X-API-Key matching INGEST_API_KEY, and fails closed when that variable is unset.',
            ],
            itemsZh: [
              '有 LLM Key 时 SentimentScorer 用模型打分，否则用关键词模式；输出为 -1 到 1 的情绪分、bullish/bearish/neutral 标签与 0 到 1 的重要度。',
              '各来源用自己的启发式生成原始情绪：CryptoPanic 投票、Reddit 赞成比、X 互动量、把恐慌贪婪指数从 0 到 100 缩放到 -1 到 1、Whale Alert 交易所流向（流出 +0.4、流入 -0.4），以及 CoinGlass 资金费率反转后限幅。',
              'KeyFigures 按别名与账号追踪政要、监管者与高管；被提及会按 market_weight 提高重要度，但不会改变情绪方向。',
              'GET /api/v1/intel/impact 的影响分析器把窗口内信息聚合成 direction、impact_score、confidence、time_horizon、drivers、key_figures、分标的 impact、risks 与 summary，没配置 LLM 时走确定性加权。',
              'POST /api/v1/intel/ingest 只在 X-API-Key 与 INGEST_API_KEY 匹配时接受外部情报推送，未配置该变量时整体拒绝，属于 fail closed。',
            ],
          },
        ],
      },
      {
        title: 'Trading on News Sentiment',
        titleZh: '新闻情绪策略与过滤规则',
        blocks: [
          {
            type: 'paragraph',
            text: 'NewsSentimentStrategy turns events into signals with three gates: importance at least importance_threshold (0.7 by default), absolute sentiment at least sentiment_threshold (0.5), and a short-term trend filter using a 10-period moving average with a configurable weight. Accepted events sit in a queue and decay after signal_decay_seconds (300 by default), so stale headlines do not trigger later. When a position is open, an opposite extreme news item with importance above 0.8 and absolute score above 0.6 triggers an early exit; a maximum holding time of 60 minutes also closes positions, and invalid or low-importance items are ignored safely.',
            textZh:
              'NewsSentimentStrategy 用三道门把事件变成信号：重要度至少 importance_threshold（默认 0.7）、情绪绝对值至少 sentiment_threshold（默认 0.5），以及一条用 10 周期均线、权重可配的短期趋势过滤。通过的事件进入队列，超过 signal_decay_seconds（默认 300 秒）后衰减，旧标题不会在很久之后触发交易。持仓期间，若出现重要度高于 0.8 且情绪绝对值高于 0.6 的反向极端新闻会提前离场；最长持仓 60 分钟也会平仓；无效或低重要度的新闻会被安全忽略。',
          },
        ],
      },
      {
        title: 'Black Swan Detection and Cross-Venue Arbitrage',
        titleZh: '黑天鹅检测与跨场所套利',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/black-swan.svg',
              alt: 'Black swan detector with velocity, spread anomaly and volatility spike signals, regime state machine with hysteresis, two-leg opportunity and implemented versus not implemented scope',
              altZh: '黑天鹅检测器的速度、价差异常与波动率飙升三信号，带滞回的 regime 状态机，双腿机会以及已实现与未实现范围',
              caption: 'The detector moves from NORMAL to STRESSED at one signal and to BLACK_SWAN at two, tightening scan cadence from 10 seconds to 2 seconds until five quiet periods pass.',
              captionZh: '检测器在一个信号时从 NORMAL 进入 STRESSED，两个信号进入 BLACK_SWAN，扫描间隔由 10 秒收紧到 2 秒，直到连续五个安静周期才降级。',
            },
          },
          {
            type: 'paragraph',
            text: 'The black swan detector fuses three stress measures: price velocity over a 300-second window beyond 15%, a spread z-score above 4 with an absolute spread above 800 basis points, and rolling volatility above five times a longer baseline. One signal enters STRESSED; two enter BLACK_SWAN; recovery requires five consecutive quiet periods. In BLACK_SWAN the scanner tightens from 10 seconds to 2 seconds. The scanner reads SOL prices from Jupiter and the Binance public ticker, computes spread in basis points, halves the spread threshold during black swan mode, and keeps opportunities only when the fee-adjusted net profit is at least 50 basis points after DEX pool and gas costs and CEX taker fees.',
            textZh:
              '黑天鹅检测器融合三项压力指标：300 秒窗口内价格速度超过 15%、价差 z-score 大于 4 且绝对价差超过 800 个基点、滚动波动率超过更长基线的五倍。命中一个信号进入 STRESSED，两个进入 BLACK_SWAN，恢复需要连续五个安静周期。进入 BLACK_SWAN 后扫描间隔从 10 秒收紧到 2 秒。扫描器从 Jupiter 与 Binance 公共 ticker 读取 SOL 价格，计算基点价差，黑天鹅模式下价差阈值减半，只在扣除 DEX 池费、gas 与 CEX taker 费后净利仍不低于 50 个基点时保留机会。',
          },
          {
            type: 'bullets',
            items: [
              'Execution buys the cheap venue leg first and sells the expensive venue leg second, with a default max notional of $1,000 and a hard executor cap of $10,000.',
              'auto_execute defaults to false: opportunities are recorded for review; simulate mode is used unless credentials are configured, and a failed second leg reports partial instead of auto-hedging.',
              'Implemented: cross-DEX and CEX-DEX spread scanning, three-signal regime detection, fee-aware filtering and a two-leg executor tested with mocked HTTP.',
              'Not implemented: atomic same-chain arbitrage with Jito bundles or flashloans, cross-chain bridge arbitrage, derivatives basis trades and WebSocket price feeds. The radar is honest about being a poller.',
            ],
            itemsZh: [
              '执行先买低价场所的一腿，再卖高价场所的一腿；默认单笔名义额上限 1,000 美元，执行器硬上限 10,000 美元。',
              'auto_execute 默认关闭，机会只被记录供人工判断；未配置凭证时走 simulate 模式，第二腿失败会报告 partial，而不是自动反向对冲。',
              '已实现：跨 DEX 与 CEX-DEX 价差扫描、三信号状态机检测、扣费过滤、mock HTTP 测试过的双腿执行器。',
              '未实现：基于 Jito bundle 或闪电贷的链上原子套利、跨链套利、衍生品基差交易与 WebSocket 行情。雷达坦诚地承认自己是轮询器。',
            ],
          },
        ],
      },
      {
        title: 'Reading Intelligence Signals with Caution',
        titleZh: '如何审慎解读智能信号',
        blocks: [
          {
            type: 'bullets',
            items: [
              'LLMs are probabilistic and can be wrong with high confidence; check the mode field and confidence, and never treat a model answer as deterministic truth.',
              'News arrives late and sentiment models compress nuance; importance thresholds and trend filters reduce noise but do not remove it.',
              'Key figure weighting changes attention, not direction; the registry is editable data, not an oracle.',
              'The black swan radar detects stress on two venues for one symbol by default; it does not prove an opportunity is risk-free.',
              'All optional external calls have a fallback, and tests mock HTTP, so offline behaviour is verifiable, while live behaviour still needs real keys and monitoring.',
            ],
            itemsZh: [
              'LLM 是概率性的，可能以高置信度给出错误答案；查看 mode 与 confidence，不要当作确定性真理。',
              '新闻天然滞后，情绪模型会压缩语义细节；重要度阈值与趋势过滤能减少噪声，但不会消除。',
              '关键人物权重改变的是注意力分配，不是方向判断；这份注册表是可编辑的数据，不是神谕。',
              '黑天鹅雷达默认只盯一个标的在两个场所的压力；它不能证明某个机会没有风险。',
              '所有可选外部调用都有降级，测试也 mock 掉 HTTP，因此离线行为可验证；真实行为仍需要真 Key 与监控。',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-backtest-optimizer',
    title: 'Inside the Trading Machine: Backtesting and Parameter Optimization',
    titleZh: '量化交易系统拆解：事件驱动回测与参数优化',
    excerpt:
      'The backtest feeds historical bars through the same on_kline contract used live, then computes return, Sharpe, drawdown, win rate and profit factor. On top of it, grid search ranks parameter sets and walk-forward validation checks whether those winners survive the next unseen window.',
    excerptZh:
      '回测把历史 K 线送进实盘同一份 on_kline 契约，再计算收益、Sharpe、回撤、胜率与盈亏比。上层用网格搜索给参数组合排序，再用滚动验证检查赢家能否在下一段未见窗口里继续站住。',
    date: '2026-12',
    tags: ['Backtest', 'Walk-Forward', 'Optimization', 'Validation'],
    category: 'quant-trading',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/backtest-loop.svg',
    sections: [
      {
        title: 'Running Strategies Through a Backtest Harness',
        titleZh: '用回测套架运行同一策略契约',
        blocks: [
          {
            type: 'paragraph',
            text: 'BacktestEngine.run(strategy, klines, market_type) iterates the bars in order. Each bar calls strategy.on_kline(kline), interprets the returned Signal as a simulated fill with commission and slippage, tracks position and cash, and appends mark-to-market equity at every close. Spot positions can only be long; futures mode can open shorts when the strategy emits sell. At the end it computes total_return, sharpe_ratio, max_drawdown, win_rate, profit_factor, net_profit, final_capital, a trade list and an equity_curve. Because the strategy object is the same class used live, a change in signal logic cannot silently diverge between research and execution.',
            textZh:
              'BacktestEngine.run(strategy, klines, market_type) 按顺序遍历 K 线。每根 K 线调用 strategy.on_kline(kline)，把返回的 Signal 按带手续费与滑点的模拟成交解释，更新持仓与现金，并在每根收盘时追加盯市权益。现货仓位只能做多；合约模式在策略发出 sell 时可以开空。结束后计算 total_return、sharpe_ratio、max_drawdown、win_rate、profit_factor、net_profit、final_capital、成交列表与 equity_curve。因为策略对象就是实盘使用的同一个类，信号逻辑的改动不会在研究与执行之间偷偷分叉。',
          },
        ],
      },
      {
        title: 'Data Sources and Simulation Assumptions',
        titleZh: '数据来源与回测循环假设',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Data fallback chain: try local database klines first, then Binance REST, then synthetic bars; the engine requires at least 50 bars and refuses shorter inputs.',
              'Simulation assumptions are simple and explicit: fills occur at bar close, commission and slippage are configured on the engine, and there is no order book, latency or partial fill model.',
              'Sharpe is computed from log returns of the equity curve, annualized using the bar duration (bars_per_year derived from bar_seconds); max drawdown is peak-to-trough on equity.',
              'Profit factor is gross profit over gross loss; when there are no losing trades it returns infinity instead of dividing by a tiny epsilon.',
              'Every run persists its summary and parameters to backtest_runs; the full trade list and equity curve stay in a 20-entry in-memory cache, so restarting clears the detailed series.',
            ],
            itemsZh: [
              '数据回退链：先读本地数据库 K 线，再试 Binance REST，最后用合成数据；引擎要求至少 50 根 K 线，更短会被拒绝。',
              '模拟假设简单且透明：按 K 线收盘价成交，手续费与滑点在引擎上配置，不模拟订单簿、延迟与部分成交。',
              'Sharpe 用权益曲线对数收益率计算，并按 bar 时长年化（由 bar_seconds 推出 bars_per_year）；最大回撤按权益峰值到谷值计算。',
              '盈亏比是总盈利除以总亏损；没有亏损交易时返回无穷大，而不是除以极小值。',
              '每次运行把摘要与参数持久化到 backtest_runs；完整成交列表与权益曲线放在 20 条内存缓存里，重启后明细会清空。',
            ],
          },
          {
            type: 'paragraph',
            text: 'These assumptions make the backtest fast and easy to reason about, and they also define its limits. Bar-close fills ignore intrabar paths, a stop-loss that would have triggered mid-bar is only checked when the strategy sees the bar, and synthetic fallback data is a smoke-test fixture rather than market evidence. The tool is a consistent harness for comparing strategy logic and parameter sets, not a tick-level execution simulator.',
            textZh:
              '这些假设让回测足够快也足够好解释，同时也划出了边界。按收盘价成交忽略了 K 线内部路径，盘中可能触发的止损只在策略看到这根 K 线时才检查，合成兜底数据只是冒烟测试材料而不是市场证据。它的定位是比较策略逻辑与参数组合的一致性套架，而不是逐笔级执行模拟器。',
          },
        ],
      },
      {
        title: 'Grid Search and Score Normalization',
        titleZh: '网格搜索与评分归一化',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/optimizer.svg',
              alt: 'Optimizer layout: grid search steps and score formula on the left, walk-forward train and test windows with aggregate metrics on the right, REST and CLI commands at bottom',
              altZh: '优化器布局：左侧网格搜索步骤与评分公式，右侧滚动训练测试窗口与聚合指标，底部 REST 与 CLI 命令',
              caption: 'Grid search normalizes metrics across all combinations before weighting; walk-forward then tests the winning parameters on unseen bars.',
              captionZh: '网格搜索先在全部组合间归一化指标再加权；滚动验证再把赢出的参数放到未见 K 线上检验。',
            },
          },
          {
            type: 'paragraph',
            text: 'GridSearchOptimizer expands a parameter grid into its cartesian product. For example, three lookback values and three entry thresholds make nine combinations. Each combination instantiates a strategy, runs a backtest, and records Sharpe, return and max drawdown. Because the three metrics have very different scales, scoring min-max normalizes each metric across all combinations first, treating NaN and infinite values as zero, then applies the default weights: 0.5 for Sharpe, 0.4 for return and a 0.1 penalty for max drawdown. Results are ranked and returned as best_params, best_score, best_metrics and all_results. The REST API keeps the 20 most recent optimization results in an in-memory cache, so restarting clears them.',
            textZh:
              'GridSearchOptimizer 把参数网格展开成笛卡尔积。比如三个 lookback 值配三个 entry_threshold 就是九种组合。每个组合实例化一个策略、运行一次回测，记录 Sharpe、收益与最大回撤。三个指标量纲差异很大，因此评分先在所有组合之间对每个指标做 min-max 归一化，把 NaN 与无穷当作零，再加权：默认 Sharpe 0.5、收益 0.4、最大回撤惩罚 0.1。结果排序后返回 best_params、best_score、best_metrics 与 all_results。REST 接口把最近 20 次优化结果存在内存缓存里，重启即清空。',
          },
        ],
      },
      {
        title: 'Walk-Forward Validation',
        titleZh: '滚动窗口验证与过拟合比',
        blocks: [
          {
            type: 'paragraph',
            text: 'WalkForwardOptimizer slices history into rolling windows. Each window has a training segment, a following test segment and a step; the defaults are 500 bars training, 100 bars test and a 100-bar step, so test segments do not overlap. On every window it runs grid search on the training slice, takes the winning parameters and backtests them on the test slice, recording in-sample and out-of-sample scores, Sharpe and return. Across windows it reports average out-of-sample score, Sharpe and return, an overfit_ratio of mean in-sample score divided by mean out-of-sample score where values near one are healthy, and param_stability measured as the coefficient of variation of each best parameter across windows. Too little data simply returns zero windows rather than fabricating a result.',
            textZh:
              'WalkForwardOptimizer 把历史切成滚动窗口。每个窗口包含训练段、紧随其后的测试段与步长；默认训练 500 根、测试 100 根、步长 100 根，测试段互不重叠。每个窗口先在训练段上跑网格搜索，取赢出参数到测试段回测，记录样本内与样本外的评分、Sharpe 与收益。跨窗口汇总平均样本外评分、Sharpe 与收益，用样本内均值除以样本外均值得到 overfit_ratio（越接近 1 越健康），用各窗口最优参数的变异系数衡量 param_stability。数据不足时直接返回零个窗口，不编造结果。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-backtest.png',
              alt: 'Backtest page with strategy, market, data source, symbol, timeframe, lookback hours and initial capital fields and a recent backtest entry',
              altZh: '回测页：策略、市场、数据源、交易对、周期、回看小时与初始资金字段，以及一条最近回测记录',
              caption: 'The backtest route runs a single strategy on a chosen data source; the optimizer tab beside it drives grid search and walk-forward.',
              captionZh: '回测路由在选定数据源上跑单个策略；旁边的参数优化标签页用来驱动网格搜索与滚动验证。',
            },
          },
        ],
      },
      {
        title: 'Running Backtests from the UI and CLI',
        titleZh: '从界面与命令行驱动回测',
        blocks: [
          {
            type: 'bullets',
            items: [
              'REST: POST /api/v1/backtest/run, GET /api/v1/backtest/{id}, POST /api/v1/strategies/{type}/optimize and /walk-forward, GET /api/v1/optimizer/results.',
              'CLI: quant-cli backtest run volume_surge -s BTCUSDT -i 1m; quant-cli optimizer optimize volume_surge --grid \'{"lookback":[10,20,30]}\'.',
              'Walk-forward CLI: quant-cli optimizer walk-forward macd_rsi --train 500 --test 100.',
              'The dashboard backtest lab and the backtest page share the same server endpoints, so results from UI and CLI are comparable.',
            ],
            itemsZh: [
              'REST：POST /api/v1/backtest/run、GET /api/v1/backtest/{id}、POST /api/v1/strategies/{type}/optimize 与 /walk-forward、GET /api/v1/optimizer/results。',
              'CLI：quant-cli backtest run volume_surge -s BTCUSDT -i 1m；quant-cli optimizer optimize volume_surge --grid \'{"lookback":[10,20,30]}\'。',
              '滚动验证 CLI：quant-cli optimizer walk-forward macd_rsi --train 500 --test 100。',
              '仪表盘的回测实验室与回测页共用同一组服务端接口，因此界面与命令行得到的结果口径一致。',
            ],
          },
        ],
      },
      {
        title: 'How Not to Fool Yourself with Backtests',
        titleZh: '如何避免被回测结果欺骗',
        blocks: [
          {
            type: 'bullets',
            items: [
              'The best grid score is still an in-sample number; only the out-of-sample distribution matters for the future.',
              'Large grids multiply the chance of finding a lucky combination. Prefer small, meaningful grids and watch the overfit ratio and parameter stability.',
              'Fees and slippage assumptions decide whether a high-frequency strategy looks viable at all; re-run with realistic costs for your venue and size.',
              'Different regimes produce different winners; a parameter set tuned on one week of bars is not a universal law.',
              'Synthetic fallback data verifies plumbing only. Use downloaded klines or exchange history for any decision you care about.',
            ],
            itemsZh: [
              '网格搜索的最高分仍然是样本内数字；面向未来时，只有样本外分布有意义。',
              '大网格会放大撞上幸运组合的概率。优先用小而合理的网格，并盯住过拟合比与参数稳定性。',
              '手续费与滑点假设决定高频策略看起来是否可行；按你的场所与资金规模代入更真实的成本重跑。',
              '不同市场状态会选出不同的赢家；在一周 K 线上调好的参数不是普适规律。',
              '合成兜底数据只能验证管线是否通畅。任何你在意的决策都应该使用下载的 K 线或交易所历史数据。',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-multicore',
    title: 'Inside the Trading Machine: A Lock-Free Multicore Engine',
    titleZh: '量化交易系统拆解：无锁共享内存的多核引擎',
    excerpt:
      'Python threads share a GIL, so the multicore engine uses separate processes pinned to physical cores. A single producer publishes klines into a POSIX shared-memory ring buffer, strategy workers read consistently through a seqlock without locks, and signals travel back through a bounded queue.',
    excerptZh:
      'Python 线程共享 GIL，所以多核引擎改用绑定到物理核的独立进程。单个行情生产者把 K 线写进 POSIX 共享内存环形缓冲，策略工作进程通过序列锁无锁一致地读取，信号再经由有界队列回到执行器。',
    date: '2026-12',
    tags: ['Multiprocessing', 'Shared Memory', 'Seqlock', 'Systems Engineering'],
    category: 'quant-trading',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/ring-buffer.svg',
    sections: [
      {
        title: 'Why Processes Instead of Threads',
        titleZh: '为什么用多进程越过 GIL',
        blocks: [
          {
            type: 'paragraph',
            text: 'The live single-process mode uses asyncio and is simple to run. When many strategies need to process the same stream without sharing one interpreter loop, the multicore engine switches to multiprocessing: one market data producer, one process per strategy and one executor consumer, connected by shared memory for market data and mp.Queue for signals. Python processes do not share the GIL, so a slow indicator calculation in one strategy cannot stall another. The cost is that data cannot be shared as Python objects; it must be serialized into a byte buffer.',
            textZh:
              '单进程实时模式基于 asyncio，运行简单。当多个策略需要处理同一路行情、又不想共享一个解释器循环时，多核引擎切到多进程：一个行情生产者、每个策略一个进程、一个执行器消费者；行情经共享内存广播，信号经 mp.Queue 传递。Python 进程不共享 GIL，因此一个策略里慢的指标计算不会拖住另一个。代价是数据不能以 Python 对象共享，必须序列化进字节缓冲。',
          },
          {
            type: 'bullets',
            items: [
              'One producer creates or attaches to a shared segment named kline_buffer and pushes each final kline JSON.',
              'Each strategy worker calls get_latest or get_slice and feeds its own BaseStrategy instance, created through the same factory as live trading.',
              'Signals go into an mp.Queue with maxsize 1000; the executor worker consumes them and calls executor.execute_signal.',
              'Synthetic random-walk mode exists for local tests and demos; real feed mode uses Binance WebSocket, ccxt.pro or DEX polling depending on the active venue.',
            ],
            itemsZh: [
              '单个生产者创建或附加名为 kline_buffer 的共享段，把每根收盘 K 线 JSON 写入。',
              '每个策略进程调用 get_latest 或 get_slice，喂给自己的 BaseStrategy 实例；实例通过实盘相同的工厂创建。',
              '信号进入最大长度 1000 的 mp.Queue；执行器进程消费信号并调用 executor.execute_signal。',
              '本地测试与演示可用合成随机游走模式；真实行情模式按当前场所选择 Binance WebSocket、ccxt.pro 或 DEX 轮询。',
            ],
          },
        ],
      },
      {
        title: 'Shared Ring Buffer Layout',
        titleZh: '共享内存环形缓冲布局',
        blocks: [
          {
            type: 'paragraph',
            text: 'The segment begins with a 64-byte header: an 8-byte magic SHMRING with trailing NUL, version 1, max_len, slot_size, write_index and a 64-bit total_writes counter, padded to alignment. Defaults are max_len 1000 and slot_size 2048, so the segment is roughly two megabytes. Each slot starts with three metadata fields: a 64-bit seqlock counter, a 64-bit timestamp in nanoseconds and a 32-bit payload length, padded to 24 bytes, followed by the JSON kline up to slot_size minus 24 bytes. A payload larger than the slot is rejected. total_writes increases monotonically while write_index wraps around the ring; attaching processes validate the magic and version header and retry briefly if the owner has not finished initialization.',
            textZh:
              '共享段开头是 64 字节头部：8 字节 magic SHMRING 带结尾 NUL、版本号 1、max_len、slot_size、write_index 与 64 位 total_writes 计数，再填充对齐。默认 max_len 为 1000、slot_size 为 2048，整段约两兆字节。每个槽位先放三个元数据字段：64 位序列锁计数、64 位纳秒时间戳与 32 位载荷长度，填充到 24 字节，后面是 JSON K 线，最长 slot_size 减 24 字节。超过槽位大小的载荷会被拒绝。total_writes 单调递增，write_index 在环上回绕；附加进程会校验 magic 与版本号，若拥有者尚未写完头部会短暂轮询重试。',
          },
        ],
      },
      {
        title: 'How the Seqlock Works in Practice',
        titleZh: '序列锁的实际工作方式',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/seqlock-multicore.svg',
              alt: 'Seqlock writer increments sequence odd before writing and even after; reader reads seq twice; process-to-core map with pinned cores',
              altZh: '序列锁写端写入前把序号变奇数、写完后变偶数；读端读取两次序号；附绑定到物理核的进程到核心映射',
              caption: 'Writers bump a per-slot counter to odd before mutating payload and to even after; readers snapshot the counter twice and retry on torn reads.',
              captionZh: '写端在改载荷前把每槽计数加为奇数、写完后加为偶数；读端两次快照计数，发现撕裂就重试。',
            },
          },
          {
            type: 'paragraph',
            text: 'A seqlock favors readers and avoids mutexes. The single writer reads a slot counter and makes it odd before touching the payload, writes metadata and bytes, then increments it to the next even number. A reader reads seq1, treats an odd value as mid-write, copies the payload, reads seq2, and accepts only when seq1 equals seq2 and both are even. With a maximum of 64 spin retries, an overlapping read is discarded and the frame is skipped instead of blocking the writer or the consumer. The implementation assumes a single producer, which matches the engine: one market data process publishes, and any number of strategy processes consume.',
            textZh:
              '序列锁偏向读端并避开互斥锁。唯一的写端先读槽位计数、在改载荷前把它变为奇数，写入元数据与字节，再递增到下一个偶数。读端读取 seq1，若为奇数就知道正在写；拷贝载荷后再读 seq2，只有 seq1 等于 seq2 且为偶数时才接受。最多自旋重试 64 次，重叠的读会被丢弃，当前帧跳过，而不是阻塞写端或消费者。该实现假设只有一个生产者，这与引擎一致：一个行情进程发布，任意多个策略进程消费。',
          },
          {
            type: 'quote',
            text: 'On this hot path a rare dropped frame is cheaper than back-pressure. Staleness is preferred over a stalled market data pipeline.',
            textZh: '在这条热路径上，偶尔丢一帧比背压便宜。宁可短暂陈旧，也不让行情管线被拖住。',
          },
        ],
      },
      {
        title: 'Process Mapping and CPU Pinning',
        titleZh: '进程映射与 CPU 绑定',
        blocks: [
          {
            type: 'paragraph',
            text: 'MultiCoreEngine reserves Core 0 for the OS and API, puts the market data producer on Core 1, assigns each strategy worker its own core from Core 2 up to N-1, and places the executor on the last core. On Linux each process calls os.sched_setaffinity to pin itself to one CPU; on macOS and Windows the call is unavailable and the engine logs a warning, then continues as ordinary multiprocessing with identical functionality but no affinity benefit. The module exposes start_market_data, start_strategies, start_executor and a combined start; stop waits for shutdown events and cleans up the shared memory segment.',
            textZh:
              'MultiCoreEngine 把 Core 0 留给操作系统与 API，Core 1 放行情生产者，从 Core 2 到 N-1 给每个策略进程分配独立核心，最后一个核心放执行器。Linux 上每个进程调用 os.sched_setaffinity 把自己绑到一个 CPU；macOS 与 Windows 上该调用不可用，引擎记录警告后按普通多进程继续，功能一致但没有亲和性收益。模块提供 start_market_data、start_strategies、start_executor 与合并的 start；stop 等待关闭事件并清理共享内存段。',
          },
          {
            type: 'bullets',
            items: [
              'Binance real feed listens to combined kline streams and only pushes bars where k.x is true, so strategies see closed candles only.',
              'Non-Binance ccxt venues use ccxt.pro watchOHLCV when available and fall back to REST polling fetchOHLCV otherwise.',
              'DEX feeds poll Jupiter price for Solana and synthesize 1m bars; the Robinhood multicore path currently falls back to synthetic data, a documented gap.',
              'The executor worker runs its own asyncio loop around executor.execute_signal, keeping venue I/O off the strategy processes.',
            ],
            itemsZh: [
              'Binance 实时行情订阅组合 K 线流，只推送 k.x 为真的 K 线，因此策略只看到已收盘的蜡烛。',
              '非 Binance 的 ccxt 场所有 watchOHLCV 时走 ccxt.pro，否则退回 REST 轮询 fetchOHLCV。',
              'DEX 行情对 Solana 轮询 Jupiter 价格并合成 1 分钟 K 线；Robinhood 的多核路径目前退回合成数据，这是已记录的缺口。',
              '执行器进程围绕 executor.execute_signal 跑自己的 asyncio 循环，把场所 I/O 留在策略进程之外。',
            ],
          },
        ],
      },
      {
        title: 'When Multicore Is Worth the Complexity',
        titleZh: '什么时候值得上多核',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Worth it when many strategies share the same symbol stream, per-strategy CPU work is non-trivial, or you are on Linux and care about deterministic core placement.',
              'Overkill for a couple of simple strategies: the asyncio single-process path is easier to debug and has fewer moving parts.',
              'Operational costs: process management, shared memory cleanup after crashes, harder stack traces, and the fact that dropped frames are part of the contract.',
              'Multicore mode is opt-in through USE_MULTICORE_ENGINE or by running python -m app.core.multicore.engine directly.',
            ],
            itemsZh: [
              '当多个策略共享同一路行情、单策略 CPU 计算不轻，或你在 Linux 上在意确定性的核心分配时，值得启用。',
              '只有一两个简单策略时属于过度设计：asyncio 单进程路径更好调试，活动部件更少。',
              '运维成本：进程管理、崩溃后的共享内存清理、更难的堆栈追踪，以及丢帧本身就是契约的一部分。',
              '多核模式通过 USE_MULTICORE_ENGINE 开启，也可以直接运行 python -m app.core.multicore.engine。',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'quant-trading-interfaces',
    title: 'Inside the Trading Machine: Web Terminal, Desktop, CLI and Deployment',
    titleZh: '量化交易系统拆解：多端界面与部署',
    excerpt:
      'One backend, three front doors. A React terminal with seven routes shares one WebSocket and one Zustand store, the Tauri desktop shell spawns the Python sidecar and lives in the system tray, and the Typer CLI works offline against the core engines or delegates to the API with --server.',
    excerptZh:
      '一个后端，三种入口。七个路由的 React 终端共用一条 WebSocket 与一个 Zustand store；Tauri 桌面壳拉起 Python sidecar 并常驻系统托盘；Typer CLI 可以离线直连核心引擎，也可以用 --server 委托给 API。',
    date: '2026-12',
    tags: ['React', 'CLI', 'Tauri', 'Docker', 'Frontend'],
    category: 'quant-trading',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/quant-trading/ui-terminal.png',
    sections: [
      {
        title: 'The Interface Layer Around One Backend',
        titleZh: '围绕同一后端的界面层',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/interfaces.svg',
              alt: 'Three interface columns: browser terminal, Tauri desktop and quant-cli, converging on FastAPI core and Docker Compose services',
              altZh: '三列入口：浏览器终端、Tauri 桌面端与 quant-cli，汇聚到 FastAPI 核心与 Docker Compose 服务',
              caption: 'Browser, desktop and CLI share one FastAPI backend and one core engine layer. The CLI can also bypass HTTP entirely in offline mode.',
              captionZh: '浏览器、桌面端与 CLI 共享同一套 FastAPI 后端与核心引擎层；CLI 在离线模式下还可以完全绕开 HTTP。',
            },
          },
          {
            type: 'paragraph',
            text: 'The interface layer is intentionally three shapes around one center. A React single-page app runs in the browser and also inside a Tauri window. A Typer CLI covers scripting and server administration. The backend is a single FastAPI process backed by the core engines and async SQLAlchemy, and the Docker Compose file packages a backend container and an Nginx frontend container on a private bridge network.',
            textZh:
              '界面层刻意做成围绕一个中心的三副面孔。React 单页应用既跑浏览器也跑在 Tauri 窗口里；Typer CLI 面向脚本与服务器运维；后端是 FastAPI 进程，背后是核心引擎与异步 SQLAlchemy；Docker Compose 把后端容器与 Nginx 前端容器放进同一私有桥接网络。',
          },
        ],
      },
      {
        title: 'The Web Trading Terminal',
        titleZh: 'Web 交易终端',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/ui-dashboard.png',
              alt: 'Dashboard page with market data center, backtest lab, strategy decision logs and live strategy monitor sidebar',
              altZh: '仪表盘页：市场数据中心、回测实验室、策略决策日志与右侧实时策略监控',
              caption: 'The dashboard route combines data persistence, backtest history, strategy logs and a live monitor. The same shell also hosts trading, intel, algorithms, news, backtest and settings.',
              captionZh: '仪表盘路由把数据持久化、回测历史、策略日志与实时监控放在一起。同一个外壳还承载交易、情报、算法、新闻、回测与设置。',
            },
          },
          {
            type: 'paragraph',
            text: 'The browser app uses React 19, Vite 8, react-router 7 and TailwindCSS 4 with a dark TradingView-inspired theme. The seven routes are trading, dashboard, intel, algorithms, news, backtest and settings. The trading terminal is eagerly loaded and holds a Lightweight Charts 5 candlestick chart, ticker bar, order book depth, order ticket, positions table, strategy panel and AI prediction strip. Dashboard charts use Recharts. The other routes are lazy loaded behind Suspense so the first paint focuses on the terminal.',
            textZh:
              '浏览器应用使用 React 19、Vite 8、react-router 7 与 TailwindCSS 4，采用类似 TradingView 的深色主题。七个路由是交易、仪表盘、情报、算法、新闻、回测与设置。交易终端急切加载，包含 Lightweight Charts 5 K 线图、报价条、深度报价、下单面板、持仓表、策略面板与 AI 预测条。仪表盘图表使用 Recharts；其余路由放在 Suspense 后面懒加载，让首屏聚焦终端。',
          },
        ],
      },
      {
        title: 'WebSocket and State Management',
        titleZh: 'WebSocket 与状态管理',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/quant-trading/frontend-dataflow.svg',
              alt: 'Frontend data flow: one market WebSocket and REST news feed into hooks and normalizers, a Zustand store with bounded arrays, selector-driven panels and performance gates',
              altZh: '前端数据流：一条行情 WebSocket 与 REST 新闻进入 hooks 与归一化层、有界数组的 Zustand store、按 selector 订阅的面板与性能闸门',
              caption: 'The top-level terminal owns the only market WebSocket. Frames are normalized, bounded in Zustand, and fanned out to panels by selectors.',
              captionZh: '顶层终端持有唯一一条行情 WebSocket。数据帧归一化后在 Zustand 中有界保存，再通过 selector 分发给各面板。',
            },
          },
          {
            type: 'bullets',
            items: [
              'useWebSocket connects to /ws/market/{symbol}, normalizes order book shapes from either {price, quantity} objects or [price, quantity] arrays, mirrors frames into marketStore and reconnects automatically.',
              'useNews fetches REST news and sentiment, reshapes backend DTOs with mapSentiment and refreshNews, and supports paging and filters.',
              'marketStore is the single source of truth: klines capped at 500, signals at 100, news at 200, optimizer results at 20, plus ticker, order book and per-symbol sentiment.',
              'Depth updates are tail-throttled to 50ms, chart series over 1500 points are downsampled while keeping the full tail, and route-level code splitting keeps the initial bundle small.',
            ],
            itemsZh: [
              'useWebSocket 连接 /ws/market/{symbol}，把 {price, quantity} 对象或 [price, quantity] 数组两种深度格式归一化，镜像进 marketStore 并自动重连。',
              'useNews 拉取 REST 新闻与情绪，用 mapSentiment 与 refreshNews 重塑后端 DTO，支持分页与筛选。',
              'marketStore 是单一数据源：K 线上限 500、信号 100、新闻 200、优化结果 20，另有 ticker、订单簿与按标的的情绪数据。',
              '深度更新尾节流到 50ms，图表序列超过 1500 点后降采样但保留完整尾部，路由级代码分割控制首包体积。',
            ],
          },
        ],
      },
      {
        title: 'The Tauri Desktop Shell',
        titleZh: 'Tauri 桌面壳与 sidecar 管理',
        blocks: [
          {
            type: 'paragraph',
            text: 'The desktop shell is Tauri 2 with a Rust backend. Instead of a browser route layout it renders a Workbench built on Allotment draggable panels, with a TickerBar on top, a StatusBar at the bottom and a SystemPanel for backend status. Rust commands start, stop and restart the Python uvicorn sidecar and report its state; a tray icon supports minimizing to tray and safely stopping the backend on exit; the notification plugin sends local alerts. The React code is the same: main.tsx checks isTauri once and renders Workbench or App, and lib/sidecar.ts and lib/notification.ts degrade to no-ops in the browser.',
            textZh:
              '桌面壳使用 Tauri 2 与 Rust 后端。它不渲染浏览器路由布局，而是渲染基于 Allotment 可拖拽面板的 Workbench：顶部 TickerBar、底部 StatusBar，以及显示后端状态的 SystemPanel。Rust 命令启动、停止、重启 Python uvicorn sidecar 并报告状态；托盘图标支持最小化到托盘与退出时安全停止后端；通知插件发送本地提醒。React 代码完全相同：main.tsx 只检查一次 isTauri 来决定渲染 Workbench 还是 App，lib/sidecar.ts 与 lib/notification.ts 在浏览器里优雅降级为空操作。',
          },
        ],
      },
      {
        title: 'The CLI for Scripts and Servers',
        titleZh: '面向脚本与服务器的 CLI',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Eight command groups: system, strategy, market, data, backtest, optimizer, trade and news, with an llm subgroup under news.',
              'Output is table by default and machine-readable JSON with --output json; global options include --no-color, --verbose and --db-url.',
              'Offline mode runs core engines directly against the database for CRUD, backtest, optimizer, data download and queries, requiring no API server.',
              'Online mode passes --server URL: ApiClient sends HTTP with optional QUANT_API_TOKEN bearer auth, needed for runtime operations like judge-now, live strategy start, state and news refresh.',
              'Three invocation styles: py -3 quant-cli at the repo root, python -m app.cli inside backend, or pip install -e . then quant-cli.',
            ],
            itemsZh: [
              '八个命令组：system、strategy、market、data、backtest、optimizer、trade、news，其中 news 下还有 llm 子组。',
              '默认 table 输出，加 --output json 输出机器可读 JSON；全局选项有 --no-color、--verbose 与 --db-url。',
              '离线模式直接操作核心引擎与数据库，覆盖增删改查、回测、优化、数据下载与查询，不需要 API 服务。',
              '在线模式传 --server URL：ApiClient 发 HTTP，可选 QUANT_API_TOKEN 作为 Bearer 鉴权，用于 judge-now、真实启停策略、运行态查询与新闻刷新。',
              '三种运行方式：仓库根目录 py -3 quant-cli、backend 下 python -m app.cli，或 pip install -e . 后直接 quant-cli。',
            ],
          },
        ],
      },
      {
        title: 'Docker Deployment and Safe Defaults',
        titleZh: 'Docker 部署与安全默认',
        blocks: [
          {
            type: 'paragraph',
            text: 'docker-compose.yml defines two services on a quant-net bridge: a backend built from Dockerfile.backend exposing uvicorn on port 8000 with quant_trading.db mounted as a volume, and a frontend built from Dockerfile.frontend served by Nginx on port 80. Both restart unless stopped and read optional backend/.env and ./.env files. The local dev setup differs: uvicorn runs on 8003 and Vite on 5190 with a proxy to /api. Keep those two topologies distinct when debugging CORS or ports.',
            textZh:
              'docker-compose.yml 在 quant-net 桥接网络上定义两个服务：后端由 Dockerfile.backend 构建，uvicorn 监听 8000 端口并挂载 quant_trading.db 卷；前端由 Dockerfile.frontend 构建，Nginx 监听 80 端口。两者都配置 unless-stopped 并读取可选的 backend/.env 与 ./.env。本地开发拓扑不同：uvicorn 跑 8003，Vite 跑 5190 并代理 /api。排查 CORS 或端口问题时先把这两套拓扑分开看。',
          },
          {
            type: 'bullets',
            items: [
              'Testnet first: Binance and per-DEX testnet flags default to safe values; no live credentials are required to boot the system.',
              'Secrets stay in environment variables; DEX private keys are never written to the database or returned by API errors, and news API errors mask tokens.',
              'The Binance rate limiter sits in front of REST calls; RiskManager exposes rule methods and live config, though execute_signal does not yet call the pre-trade checks.',
              'Boundary: the REST API has no full user authentication layer. The Compose file is a baseline deployment, not a hardened internet-facing gateway; put it behind TLS, a reverse proxy or a trusted network, and add authentication before exposing it.',
            ],
            itemsZh: [
              '测试网优先：Binance 与各 DEX 的测试网开关默认指向安全值，启动系统不需要任何实盘凭证。',
              '密钥只留在环境变量里；DEX 私钥从不入库，也不会出现在 API 错误中，新闻 API 错误会对 token 脱敏。',
              'Binance 限流器挡在 REST 调用之前；RiskManager 提供规则方法与实时配置，但 execute_signal 尚未调用交易前检查。',
              '边界：REST API 没有完整的用户鉴权层。Compose 文件是基线部署，不是面向公网的加固网关；请放在 TLS、反向代理或可信网络之后，并在暴露前补上认证。',
            ],
          },
        ],
      },
      {
        title: 'Closing Notes on the Series',
        titleZh: '写在系列最后',
        blocks: [
          {
            type: 'paragraph',
            text: 'Across eight parts the same ideas kept returning: narrow contracts let strategies, venues and interfaces change without ripple; graceful degradation keeps the system usable without every API key; explicit failure modes such as rejected trigger orders or dropped seqlock frames are more valuable than silent fallbacks; and honest boundaries, testnet defaults, mocked tests and documented gaps, are what make a trading platform trustworthy to develop against. Every module can be replaced independently because the seams were drawn before the features piled on.',
            textZh:
              '八篇走下来，反复出现的还是那几个想法：窄契约让策略、场所与界面可独立变化不起涟漪；优雅降级让系统不依赖每个 API Key 也能用；明确报错比如拒绝条件单或序列锁丢帧，比静默回退更有价值；诚实的边界、测试网默认、mock 测试与写明缺口，才让一个交易平台值得在其上开发。每个模块都能独立替换，因为接缝在功能堆积之前就已经画好。',
          },
        ],
      },
    ],
  },
]
