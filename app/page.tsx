export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Polymarket 期权策略分析
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            深入解析预测市场中的高级交易策略
          </p>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2">
              一、Polymarket 市场特点
            </h2>
            <div className="space-y-3 text-gray-700 dark:text-gray-300">
              <p>
                Polymarket 是一个去中心化的预测市场平台，用户可以对真实世界事件的结果进行交易。
                虽然它本质上不是传统的期权市场，但其二元结果的特性使其类似于数字期权（Digital Options）或二元期权（Binary Options）。
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>结算价格：</strong>事件结果为&ldquo;是&rdquo;则价格为 $1，&ldquo;否&rdquo;则为 $0</li>
                <li><strong>交易范围：</strong>价格在 $0.01 到 $0.99 之间波动</li>
                <li><strong>流动性：</strong>热门事件通常具有较高的流动性</li>
                <li><strong>无到期损耗：</strong>不像传统期权有时间价值衰减（Theta Decay）</li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-green-500 pb-2">
              二、核心交易策略
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-blue-800 dark:text-blue-300">
                  1. 概率套利策略 (Probability Arbitrage)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  <strong>原理：</strong>利用市场定价与真实概率之间的差异获利。
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>适用场景：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>市场过度反应短期新闻</li>
                    <li>低流动性导致的定价偏差</li>
                    <li>对冲基金或大户的情绪性交易</li>
                  </ul>
                  <p className="mt-3"><strong>执行方式：</strong></p>
                  <p>如果某事件真实概率为 60%，但市场价格只有 $0.45，则买入&ldquo;是&rdquo;合约。预期收益 = (0.6 × $1 - 0.45) / 0.45 = 33.3%</p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-green-800 dark:text-green-300">
                  2. 跨市场对冲策略 (Cross-Market Hedging)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  <strong>原理：</strong>在相关联的多个市场间建立对冲头寸。
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>示例：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>同时交易&ldquo;特朗普获胜&rdquo;和&ldquo;民主党获胜&rdquo;</li>
                    <li>对冲 Bitcoin 价格相关的多个事件</li>
                    <li>利用时间差异的事件关联</li>
                  </ul>
                  <p className="mt-3"><strong>风险管理：</strong></p>
                  <p>确保总持仓成本低于 $1，锁定无风险利润或减少单边暴露。</p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-purple-800 dark:text-purple-300">
                  3. 波动率交易策略 (Volatility Trading)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  <strong>原理：</strong>利用事件不确定性变化带来的价格波动。
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>做多波动率：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>在价格 $0.50 附近时买入</li>
                    <li>当价格向 $0.30 或 $0.70 移动时卖出</li>
                    <li>适合新闻密集型事件</li>
                  </ul>
                  <p className="mt-3"><strong>做空波动率：</strong></p>
                  <p>在极端价格（$0.05 或 $0.95）附近卖出，等待均值回归。</p>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-orange-800 dark:text-orange-300">
                  4. 时间衰减套利 (Time Decay Arbitrage)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  <strong>原理：</strong>利用事件临近时的价格收敛。
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>策略类型：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>早期买入低估的合约，等待价格修正</li>
                    <li>在事件前 24-48 小时，价格通常更接近真实概率</li>
                    <li>结合信息优势，在关键时间节点交易</li>
                  </ul>
                  <p className="mt-3"><strong>最佳时机：</strong></p>
                  <p>重大新闻发布前后、辩论后、民调发布时。</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-red-500 pb-2">
              三、高级策略组合
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-indigo-800 dark:text-indigo-300">
                  策略 A: 多腿套利组合 (Multi-Leg Arbitrage)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  当一个复杂事件可以分解为多个子事件时：
                </p>
                <div className="bg-white dark:bg-gray-800 rounded p-4 text-sm space-y-2">
                  <p><strong>示例：</strong>总统选举</p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>买入&ldquo;候选人A获胜&rdquo;合约 @ $0.55</li>
                    <li>买入&ldquo;候选人A赢得关键州&rdquo;合约 @ $0.60</li>
                    <li>如果逻辑上前者成立必然导致后者，但价格倒挂，则存在套利机会</li>
                  </ul>
                  <p className="mt-2 text-green-600 dark:text-green-400 font-semibold">
                    预期收益：无风险或低风险利润
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-rose-800 dark:text-rose-300">
                  策略 B: 信息不对称策略 (Information Asymmetry)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  利用专业知识或信息优势：
                </p>
                <div className="bg-white dark:bg-gray-800 rounded p-4 text-sm space-y-2">
                  <p><strong>应用场景：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li><strong>体育赛事：</strong>了解球队伤病、战术变化</li>
                    <li><strong>加密货币：</strong>深入理解技术指标和链上数据</li>
                    <li><strong>政治事件：</strong>区域性专业知识或民意研究</li>
                    <li><strong>经济数据：</strong>提前分析宏观经济指标</li>
                  </ul>
                  <p className="mt-2 text-amber-600 dark:text-amber-400 font-semibold">
                    关键：信息优势必须可量化且具有时效性
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-emerald-800 dark:text-emerald-300">
                  策略 C: 做市商策略 (Market Making)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  提供流动性并赚取买卖价差：
                </p>
                <div className="bg-white dark:bg-gray-800 rounded p-4 text-sm space-y-2">
                  <p><strong>操作方法：</strong></p>
                  <ul className="list-disc list-inside ml-2 space-y-1">
                    <li>同时挂出买单和卖单，价差通常为 1-3%</li>
                    <li>选择中等流动性的市场（避免过于热门或冷门）</li>
                    <li>动态调整报价，根据订单流向平衡库存</li>
                    <li>使用算法自动化执行，减少手动操作</li>
                  </ul>
                  <p className="mt-2 text-blue-600 dark:text-blue-400 font-semibold">
                    风险：需要足够的资金和快速的执行系统
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-yellow-500 pb-2">
              四、风险管理原则
            </h2>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-5">
                <h4 className="font-semibold text-red-800 dark:text-red-300 mb-2">⚠️ 仓位管理</h4>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 单个事件不超过总资金 5-10%</li>
                  <li>• 相关事件总敞口不超过 30%</li>
                  <li>• 保持足够的流动性储备</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-5">
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">📊 概率校准</h4>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 使用多个数据源交叉验证</li>
                  <li>• 建立概率模型并持续更新</li>
                  <li>• 避免过度自信偏差</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-5">
                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">🎯 退出策略</h4>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 设定明确的止盈止损点</li>
                  <li>• 当基本面改变时及时退出</li>
                  <li>• 避免情绪化持仓</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-indigo-500 pb-2">
              五、实用工具与技巧
            </h2>
            
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">📈 数据分析工具</h4>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• <strong>价格追踪：</strong>使用 API 自动获取历史价格数据</li>
                    <li>• <strong>交易量分析：</strong>识别大额交易和市场趋势</li>
                    <li>• <strong>相关性分析：</strong>找出强相关的市场对</li>
                    <li>• <strong>概率建模：</strong>使用贝叶斯推断更新概率</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">🤖 自动化交易</h4>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• <strong>警报系统：</strong>价格到达特定阈值时通知</li>
                    <li>• <strong>自动下单：</strong>利用 Polymarket API 实现</li>
                    <li>• <strong>回测系统：</strong>验证策略历史表现</li>
                    <li>• <strong>风险监控：</strong>实时追踪组合风险指标</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white border-b-2 border-purple-500 pb-2">
              六、关键成功因素
            </h2>
            
            <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-rose-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-rose-900/20 rounded-lg p-6">
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">🧠</span>
                  <div>
                    <strong>深度研究：</strong>
                    <p className="text-sm mt-1">对交易的事件领域有深入理解，避免盲目跟风。建立自己的分析框架和信息源。</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-3">⚡</span>
                  <div>
                    <strong>快速反应：</strong>
                    <p className="text-sm mt-1">重大新闻后，市场价格可能在几分钟内调整。需要快速的决策和执行能力。</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📊</span>
                  <div>
                    <strong>量化分析：</strong>
                    <p className="text-sm mt-1">使用数学模型和统计方法，而非纯粹的直觉。记录所有交易并进行复盘分析。</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-3">🎲</span>
                  <div>
                    <strong>概率思维：</strong>
                    <p className="text-sm mt-1">理解没有 100% 确定的事情。关注长期期望值而非单次结果。</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-3">🛡️</span>
                  <div>
                    <strong>纪律执行：</strong>
                    <p className="text-sm mt-1">严格遵守风险管理规则，避免报复性交易。保持情绪稳定，理性决策。</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-10 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-3">💡 总结</h3>
            <p className="text-sm leading-relaxed">
              Polymarket 提供了独特的交易机会，结合了金融市场的量化方法和对真实世界事件的深入理解。
              成功的交易者需要在概率分析、风险管理、信息搜集和快速执行之间找到平衡。
              记住：<strong>市场价格反映的是群体智慧，但也存在系统性偏差和套利机会</strong>。
              通过持续学习、严谨分析和纪律执行，可以在这个市场中获得稳定收益。
            </p>
          </div>
        </div>

        <footer className="text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>⚠️ 免责声明：本分析仅供教育和信息目的，不构成投资建议。交易有风险，投资需谨慎。</p>
        </footer>
      </main>
    </div>
  );
}
