import Link from "next/link";
import { PROVINCES, REGIONS, TOTAL_FIGURES, TOTAL_PROVINCES } from "@/data";

export default function Home() {
  return (
    <>
      <header className="wrap topbar">
        <span className="brand">中国伟人图鉴</span>
        <span>GREATS OF CHINA</span>
      </header>

      <main>
        <section className="wrap hero">
          <div className="seal-xl">伟</div>
          <h1>
            中国伟人图鉴
            <span className="en">GREATS OF CHINA</span>
          </h1>
          <p className="sub">
            三十四省，三千年底蕴——每个省区最值得记住的人物：
            帝王将相、文人墨客、实业家、科学家、当代巨匠。
          </p>
          <div className="stats">
            <div>
              <b>{TOTAL_PROVINCES}</b>
              <span>省区</span>
            </div>
            <div>
              <b>{TOTAL_FIGURES}</b>
              <span>伟人</span>
            </div>
            <div>
              <b>八</b>
              <span>大区</span>
            </div>
          </div>
        </section>

        {REGIONS.map((region) => {
          const list = PROVINCES.filter((p) => p.region === region);
          return (
            <section className="wrap region" key={region}>
              <div className="region-head">
                <h2>{region}</h2>
                <span className="count">{list.length} 省区</span>
              </div>
              <div className="pgrid">
                {list.map((p) => (
                  <Link href={`/provinces/${p.slug}`} className="pcard" key={p.slug}>
                    <div className="row">
                      <span className="seal">{p.short}</span>
                      <h3>{p.name}</h3>
                    </div>
                    <p className="tagline">{p.tagline}</p>
                    <div className="foot">
                      <span>
                        {p.figures.length} 位 · <em>查看</em>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <section className="wrap sov-section">
          <div className="region-head">
            <h2>主权工具与典藏</h2>
            <span className="count">SOVEREIGN INFRASTRUCTURE</span>
          </div>
          <p className="sov-lead">
            只读历史与思想却没有自有执行系统，每周仍会白白烧掉 20 小时与 $1,739 分散软件订阅成本；但是大多数建造者仍卡在工具拼接。经过 30 天实测 83 套在线 MCP/x402 工具，第一步可直接通过两条主权路径立即交付落地。
          </p>
          <div className="sov-grid">
            <a
              href="https://psyverse.fun/pay?src=china-greats&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="sov-card"
            >
              <span className="sov-kicker">五卷全集 · ¥99 / ¥199 · 1v1 ¥2,999</span>
              <h3>《现实主权：一人工业联合体》</h3>
              <p>
                18 万字五卷本实践论 + 离线交互 Web-Book + Obsidian 双链知识库，面向个人工业联合体与硅基智能体架构。
              </p>
              <span className="sov-cta">直达自贩机解锁 ?sku=master →</span>
            </a>
            <a
              href="https://psyverse.fun/pay?src=china-greats&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="sov-card"
            >
              <span className="sov-kicker">生产级套件 · $59 打包（单买 $1,739 · 省 $1,680）</span>
              <h3>Sovereign AI Hub（83 工具 · 81 源码包）</h3>
              <p>
                83 款在线 Base USDC x402 API 与 MCP 端点 + 81 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签，零平台抽成。
              </p>
              <span className="sov-cta">直达解锁 81 件套 ($59) →</span>
            </a>
          </div>
          <div className="sov-links">
            <a href="https://sovereign-ai.psyverse.fun/?src=china-greats" target="_blank" rel="noopener noreferrer">
              浏览 83 款在线 x402 工具 ↗
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=china-greats" target="_blank" rel="noopener noreferrer">
              AI 搞钱实战配方库 ↗
            </a>
            <a href="https://psyverse.fun/payment?src=china-greats" target="_blank" rel="noopener noreferrer">
              微信 · 支付宝 · Base USDC · PayPal 统一收款 ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap row">
          <span>中国伟人图鉴 · Greats of China</span>
          <a href="https://psyverse.fun/pay?src=china-greats&sku=master" target="_blank" rel="noopener noreferrer">《现实主权》</a>
          <a href="https://psyverse.fun/pay?src=china-greats&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer">81 AI Kits ($59)</a>
          <a href="https://ai-for-money.psyverse.fun/?src=china-greats" target="_blank" rel="noopener noreferrer">AI for Money</a>
          <a href="https://psyverse.fun/payment?src=china-greats" target="_blank" rel="noopener noreferrer">统一收款</a>
          <Link href="https://psyverse.fun">Psyverse Portfolio</Link>
          <span>By Gewenbo</span>
        </div>
      </footer>
    </>
  );
}
