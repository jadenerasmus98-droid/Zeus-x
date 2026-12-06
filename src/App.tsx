import { useState } from 'react'
import { Activity, Bot, ChevronRight, CircleHelp, Crosshair, Gauge, LayoutDashboard, Menu, Pause, Play, Radio, Settings2, ShieldCheck, Sparkles, Wallet, X, Zap } from 'lucide-react'

type Tab = 'home' | 'tools' | 'metatrader'

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState<'AUTO' | 'MANUAL'>('MANUAL')
  const [account, setAccount] = useState<'DEMO' | 'LIVE'>('DEMO')
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [
    { id: 'home' as const, label: 'Home', icon: LayoutDashboard },
    { id: 'tools' as const, label: 'AI Tools', icon: Sparkles },
    { id: 'metatrader' as const, label: 'MetaTrader', icon: Radio },
  ]

  return <main className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
      <a className="brand" href="#" onClick={e => { e.preventDefault(); setTab('home') }}><span className="brand-mark"><Zap size={19} fill="currentColor"/></span><span><strong>ZEUS <i>X</i></strong><small>AI TRADING INTELLIGENCE</small></span></a>
      <div className="top-actions"><span className="account-pill"><span className="status-dot"/> {account} ACCOUNT</span><button className="icon-button" aria-label="Help"><CircleHelp size={18}/></button></div>
    </header>
    {menuOpen && <div className="mobile-menu-panel">{nav.map(item => <button key={item.id} onClick={() => { setTab(item.id); setMenuOpen(false) }}><item.icon size={17}/>{item.label}</button>)}</div>}
    <div className="page-wrap">
      <aside className="sidebar"><div className="side-label">WORKSPACE</div>{nav.map(item => <button key={item.id} className={`nav-link ${tab === item.id ? 'active' : ''}`} onClick={() => setTab(item.id)}><item.icon size={18}/><span>{item.label}</span>{tab === item.id && <span className="nav-indicator"/>}</button>)}<div className="side-bottom"><div className="side-label">SYSTEM</div><button className="nav-link"><Settings2 size={18}/><span>Settings</span></button><div className="sidebar-note"><ShieldCheck size={17}/><span><b>Risk controls</b><small>Demo environment active</small></span></div></div></aside>
      <section className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> OLYMPUS TRADING SYSTEM</div><h1>{tab === 'home' ? 'Command Center' : tab === 'tools' ? 'ZEUS X Intelligence' : 'MetaTrader Link'}</h1><p>{tab === 'home' ? 'Your markets. Your strategy. Your command.' : tab === 'tools' ? 'Your trading intelligence workspace.' : 'Broker connectivity and account status.'}</p></div><div className="date-chip"><span className="live-pulse"/> SYSTEM READY</div></div>
        {tab === 'home' && <>
          <div className="hero-card"><div className="hero-grid"/><div className="hero-copy"><div className="hero-kicker"><Zap size={13} fill="currentColor"/> ZEUS X AUTONOMOUS ENGINE</div><h2>Command<br/><em>the markets.</em></h2><p>Precision-focused trading intelligence, built around your rules.</p><div className="hero-actions"><button className={`primary-button ${running ? 'stop' : ''}`} onClick={() => setRunning(!running)}>{running ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}{running ? 'PAUSE ENGINE' : 'START ENGINE'}</button><span className="engine-state"><span className={`state-dot ${running ? 'on' : ''}`}/>{running ? 'ENGINE ACTIVE · PREVIEW' : 'ENGINE STANDBY'}</span></div></div><div className="hero-emblem"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="emblem-core"><Zap size={54} fill="currentColor"/></div><span className="emblem-caption">ZEUS X</span></div><div className="hero-footer"><span><span className="tiny-dot"/> SECURE SESSION</span><span>BUILD 0.1.0 · DEMO PREVIEW</span></div></div>
          <div className="section-heading"><div><span className="eyebrow">LIVE CONFIGURATION</span><h3>Engine controls</h3></div><span className="subtle-tag">DEMO FIRST</span></div>
          <div className="control-grid">
            <div className="panel control-panel"><div className="panel-top"><span className="panel-icon"><Bot size={17}/></span><span className="panel-label">EXECUTION MODE</span><span className="panel-help">01</span></div><div className="segmented"><button className={mode === 'AUTO' ? 'selected' : ''} onClick={() => setMode('AUTO')}>AUTO</button><button className={mode === 'MANUAL' ? 'selected' : ''} onClick={() => setMode('MANUAL')}>MANUAL</button></div><p>{mode === 'AUTO' ? 'Automatic mode selected. Broker execution is not connected in this preview.' : 'Review each proposed setup and approve it before execution.'}</p></div>
            <div className="panel control-panel"><div className="panel-top"><span className="panel-icon"><Wallet size={17}/></span><span className="panel-label">ACCOUNT ENVIRONMENT</span><span className="panel-help">02</span></div><div className="segmented"><button className={account === 'DEMO' ? 'selected' : ''} onClick={() => setAccount('DEMO')}>DEMO</button><button className={account === 'LIVE' ? 'selected' : ''} onClick={() => setAccount('LIVE')}>LIVE</button></div><p>{account === 'DEMO' ? 'Safe preview environment. No real funds or orders are involved.' : 'Live trading is unavailable until a verified broker connection and safeguards are configured.'}</p>{account === 'LIVE' && <div className="warning-note">Live mode is locked in this build.</div>}</div>
          </div>
          <div className="section-heading"><div><span className="eyebrow">MARKET WATCH</span><h3>Market overview</h3></div><span className="subtle-tag">WATCHLIST</span></div>
          <div className="market-card panel"><div className="market-main"><div className="market-symbol"><span className="gold-icon">Au</span><span><b>Gold / US Dollar</b><small>XAUUSD · SPOT GOLD</small></span></div><div className="market-price"><b>—</b><small>Live price not connected</small></div></div><div className="market-stats"><div><small>TIMEFRAME</small><b>M5 / M15</b></div><div><small>STRATEGY</small><b>ICT CONCEPTS</b></div><div><small>RISK PER TRADE</small><b>0.25%*</b></div><div><small>DATA FEED</small><b className="muted-value">OFFLINE</b></div></div><div className="market-foot">*Illustrative default from earlier project discussions. Confirm before enabling a strategy.</div></div>
        </>}
        {tab === 'tools' && <div className="tool-grid"><div className="panel tool-card"><span className="panel-icon"><Crosshair size={20}/></span><h3>Setup Scanner</h3><p>Scan for market structure, liquidity and fair value gap conditions.</p><span className="coming-soon">ENGINE NOT CONNECTED</span></div><div className="panel tool-card"><span className="panel-icon"><Gauge size={20}/></span><h3>Risk Calculator</h3><p>Plan position size from account balance, stop distance and risk percentage.</p><span className="coming-soon">NEXT BUILD</span></div><div className="panel tool-card"><span className="panel-icon"><Activity size={20}/></span><h3>Trade Journal</h3><p>Review decisions, execution records and performance once data is connected.</p><span className="coming-soon">NEXT BUILD</span></div><div className="panel tool-card"><span className="panel-icon"><ShieldCheck size={20}/></span><h3>Risk Guard</h3><p>Daily loss limit, maximum trades and emergency stop controls.</p><span className="coming-soon">NEXT BUILD</span></div></div>}
        {tab === 'metatrader' && <div className="panel connection-card"><div className="connection-symbol"><Radio size={27}/></div><span className="eyebrow">BROKER BRIDGE</span><h2>Connect MetaTrader</h2><p>ZEUS X is not connected to a MetaTrader account yet. The secure connection layer will be added separately. Never enter your broker password into this preview.</p><div className="connection-row"><span>Connection status</span><b className="offline"><span className="state-dot"/> NOT CONNECTED</b></div><div className="connection-row"><span>Trading platform</span><b>MT5 · PLANNED</b></div><div className="connection-row"><span>Execution permission</span><b>DISABLED</b></div><button className="secondary-button" disabled>CONNECTION SETUP · COMING SOON <ChevronRight size={15}/></button></div>}
        <footer className="footer-note"><ShieldCheck size={14}/> ZEUS X preview · No live market data or real trade execution <span>BUILT FOR CONTROL</span></footer>
      </section>
    </div>
    <nav className="bottom-nav">{nav.map(item => <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => setTab(item.id)}><item.icon size={19}/><span>{item.label}</span></button>)}</nav>
  </main>
}
