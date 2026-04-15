import React, { useState, useRef, useEffect } from 'react';
import { createChart } from 'lightweight-charts';
import './App.css';

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const Icons = {
  Home: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Radio: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>
    </svg>
  ),
  HelpCircle: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  MessageSquare: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Terminal: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
    </svg>
  ),
  MoreHorizontal: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>
    </svg>
  ),
  Search: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  Mic: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  Plus: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  ChevronLeft: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  TrendingUp: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  Zap: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  Star: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Flame: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/>
    </svg>
  ),
  Shuffle: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  ),
  Clock: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  Repeat: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  ),
  Eye: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Grid: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  ),
  List: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  ),
  Settings: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  X: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  Bolt: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  Send: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  Upload: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
    </svg>
  ),
  User: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Lock: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  Wallet: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  ArrowUp: () => (
    <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4L4 14h16L12 4z"/>
    </svg>
  ),
  ArrowDown: () => (
    <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 20L4 10h16L12 20z"/>
    </svg>
  ),
};

// ─── Candlestick Chart ────────────────────────────────────────────────────────
// Converts a close-price series into OHLC candles, then draws them as SVG.
function buildCandles(closes) {
  const candles = [];
  for (let i = 0; i < closes.length; i++) {
    const open  = i === 0 ? closes[0] : closes[i - 1];
    const close = closes[i];
    const isUp  = close >= open;
    // Wick extends ±(5-15)% beyond the body
    const wickRng = Math.abs(close - open) * (0.5 + Math.random() * 1.2) + 0.05;
    const high  = Math.max(open, close) + wickRng * (0.4 + Math.random() * 0.6);
    const low   = Math.min(open, close) - wickRng * (0.3 + Math.random() * 0.5);
    candles.push({ open, close, high, low, isUp });
  }
  return candles;
}

// Seed-stable random so candles don't re-render every time
function seededCandles(closes, seed) {
  // simple LCG so the same coin always gets the same candles
  let s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
  const candles = [];
  for (let i = 0; i < closes.length; i++) {
    const open  = i === 0 ? closes[0] : closes[i - 1];
    const close = closes[i];
    const wickRng = Math.abs(close - open) * (0.5 + rand() * 1.2) + 0.05;
    const high  = Math.max(open, close) + wickRng * (0.4 + rand() * 0.6);
    const low   = Math.min(open, close) - wickRng * (0.3 + rand() * 0.5);
    candles.push({ open, close, high, low, isUp: close >= open });
  }
  return candles;
}

function CandlestickChart({ data, height = 60, width = 160, seed = 1, mini = false }) {
  if (!data || data.length < 2) return null;

  const candles = seededCandles(data, seed);
  const allHighs = candles.map(c => c.high);
  const allLows  = candles.map(c => c.low);
  const dataMax  = Math.max(...allHighs);
  const dataMin  = Math.min(...allLows);
  const range    = dataMax - dataMin || 1;

  const pad   = mini ? 1 : 4;
  const drawH = height - pad * 2;
  const toY   = v => pad + drawH - ((v - dataMin) / range) * drawH;

  const n         = candles.length;
  const totalW    = width;
  const candleW   = totalW / n;
  const bodyW     = Math.max(candleW * 0.55, 1.5);
  const wickW     = mini ? 0.8 : 1;

  const GREEN = '#00d97e';
  const RED   = '#ff3b5c';
  const GREEN_DIM = '#00d97e33';
  const RED_DIM   = '#ff3b5c22';

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="sparkline"
      preserveAspectRatio="none"
      style={{ display:'block' }}
    >
      {/* subtle grid lines */}
      {!mini && [0.25, 0.5, 0.75].map(f => (
        <line key={f}
          x1={0} y1={pad + drawH * (1 - f)}
          x2={width} y2={pad + drawH * (1 - f)}
          stroke="#ffffff08" strokeWidth="0.5" />
      ))}

      {candles.map((c, i) => {
        const cx     = i * candleW + candleW / 2;
        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyBot = toY(Math.min(c.open, c.close));
        const bodyH   = Math.max(bodyBot - bodyTop, mini ? 1 : 1.5);
        const col     = c.isUp ? GREEN : RED;
        const colDim  = c.isUp ? GREEN_DIM : RED_DIM;

        return (
          <g key={i}>
            {/* wick */}
            <line
              x1={cx} y1={toY(c.high)}
              x2={cx} y2={toY(c.low)}
              stroke={col} strokeWidth={wickW} opacity={0.8}
            />
            {/* body */}
            <rect
              x={cx - bodyW / 2}
              y={bodyTop}
              width={bodyW}
              height={bodyH}
              fill={col}
              rx={mini ? 0.5 : 1}
            />
          </g>
        );
      })}
    </svg>
  );
}

// ─── Live Candlestick Chart ───────────────────────────────────────────────────
function makeLiveCandle(prevClose, trend = 0) {
  const bias   = trend * 0.012; // slight directional bias
  const change = (Math.random() - 0.48 + bias) * prevClose * 0.06;
  const close  = Math.max(prevClose + change, prevClose * 0.01);
  const open   = prevClose;
  const isUp   = close >= open;
  const bodySize = Math.abs(close - open);
  const wickTop  = bodySize * (0.3 + Math.random() * 0.9);
  const wickBot  = bodySize * (0.2 + Math.random() * 0.7);
  return {
    open, close, isUp,
    high: Math.max(open, close) + wickTop,
    low:  Math.min(open, close) - wickBot,
  };
}

function LiveCandlestickChart({ baseData, seed, basePrice, trend = 1 }) {
  const MAX = 40;
  const initCandles = () => {
    const closes = baseData;
    const candles = seededCandles(closes, seed);
    // extend to MAX candles
    let last = candles[candles.length - 1].close;
    while (candles.length < MAX) {
      const c = makeLiveCandle(last, trend);
      candles.push(c);
      last = c.close;
    }
    return candles.slice(-MAX);
  };

  const [candles,      setCandles]      = useState(initCandles);
  const [livePrice,    setLivePrice]    = useState(basePrice);
  const [currentCandle, setCurrentCandle] = useState(() => makeLiveCandle(basePrice, trend));

  useEffect(() => {
    // Update current (forming) candle every 300ms
    const tickInterval = setInterval(() => {
      setCurrentCandle(prev => {
        const move = (Math.random() - 0.48 + trend * 0.01) * prev.open * 0.015;
        const newClose = Math.max(prev.open + move + (prev.close - prev.open) * 0.6, prev.open * 0.01);
        setLivePrice(newClose);
        return {
          ...prev,
          close: newClose,
          isUp:  newClose >= prev.open,
          high:  Math.max(prev.high, newClose),
          low:   Math.min(prev.low,  newClose),
        };
      });
    }, 350);

    // Commit candle every 2s
    const candleInterval = setInterval(() => {
      setCandles(prev => {
        const last = prev[prev.length - 1];
        const next = makeLiveCandle(last.close, trend);
        setCurrentCandle(next);
        return [...prev.slice(-MAX + 1), last];
      });
    }, 2000);

    return () => { clearInterval(tickInterval); clearInterval(candleInterval); };
  }, [trend]);

  const allCandles = [...candles, currentCandle];
  const width = 480; const height = 160; const pad = 6;
  const drawH = height - pad * 2;
  const allHighs = allCandles.map(c => c.high);
  const allLows  = allCandles.map(c => c.low);
  const dataMax  = Math.max(...allHighs);
  const dataMin  = Math.min(...allLows);
  const range    = dataMax - dataMin || 1;
  const toY      = v => pad + drawH - ((v - dataMin) / range) * drawH;

  const n       = allCandles.length;
  const candleW = width / n;
  const bodyW   = Math.max(candleW * 0.6, 2);
  const GREEN = '#00d97e'; const RED = '#ff3b5c';

  const isUp = livePrice >= basePrice;

  return (
    <div className="live-chart-wrap">
      <div className="live-chart-header">
        <span className="live-chart-price" style={{ color: isUp ? GREEN : RED }}>
          ${livePrice.toFixed(livePrice < 0.001 ? 8 : livePrice < 1 ? 6 : 4)}
        </span>
        <span className="live-chart-pct" style={{ color: isUp ? GREEN : RED }}>
          {isUp ? '+' : ''}{(((livePrice - basePrice) / basePrice) * 100).toFixed(2)}%
        </span>
        <span className="live-badge-small">LIVE</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width:'100%', height:160, display:'block' }} preserveAspectRatio="none">
        {/* grid */}
        {[0.2,0.4,0.6,0.8].map(f => (
          <line key={f} x1={0} y1={pad + drawH*(1-f)} x2={width} y2={pad + drawH*(1-f)}
            stroke="#ffffff0a" strokeWidth="0.5" strokeDasharray="3,3" />
        ))}
        {allCandles.map((c, i) => {
          const cx    = i * candleW + candleW / 2;
          const bTop  = toY(Math.max(c.open, c.close));
          const bBot  = toY(Math.min(c.open, c.close));
          const bH    = Math.max(bBot - bTop, 1);
          const col   = c.isUp ? GREEN : RED;
          const isLast = i === allCandles.length - 1;
          return (
            <g key={i}>
              <line x1={cx} y1={toY(c.high)} x2={cx} y2={toY(c.low)}
                stroke={col} strokeWidth={isLast ? 1 : 0.8} opacity={0.85} />
              <rect x={cx - bodyW/2} y={bTop} width={bodyW} height={bH}
                fill={col} rx={1} opacity={isLast ? 1 : 0.9} />
              {isLast && (
                <line x1={cx + bodyW/2} y1={toY(c.close)} x2={width} y2={toY(c.close)}
                  stroke={col} strokeWidth={0.5} strokeDasharray="2,2" opacity={0.5} />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── TradingView Lightweight Chart (real OHLC from pump.fun) ─────────────────
function TradingViewChart({ mint, basePrice }) {
  const containerRef = useRef();
  const chartRef     = useRef();
  const seriesRef    = useRef();
  const [price,    setPrice]    = useState(basePrice);
  const [pctChg,   setPctChg]   = useState(0);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(false);
  const startPriceRef = useRef(basePrice);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const chart = createChart(el, {
      width:  el.clientWidth,
      height: 220,
      layout: { background:{ type:'solid', color:'#080808' }, textColor:'#444', fontSize:10 },
      grid:   { vertLines:{ color:'#111' }, horzLines:{ color:'#111' } },
      crosshair: { mode:1 },
      rightPriceScale: { borderColor:'#1a1a1a', textColor:'#555' },
      timeScale: { borderColor:'#1a1a1a', timeVisible:true, secondsVisible:true },
      handleScroll: true, handleScale: true,
    });
    chartRef.current = chart;

    const series = chart.addCandlestickSeries({
      upColor:'#00d97e', downColor:'#ff3b5c',
      borderVisible: false,
      wickUpColor:'#00d97e', wickDownColor:'#ff3b5c',
    });
    seriesRef.current = series;

    const onResize = () => { if (el && chart) chart.applyOptions({ width: el.clientWidth }); };
    window.addEventListener('resize', onResize);

    let lastFetchedIds = new Set();

    const fetchTrades = async (limit) => {
      const PUMP = `https://frontend-api.pump.fun/trades/all?mint=${mint}&offset=0&limit=${limit}&minimumSize=0`;
      const urls = [
        `/api/pump/trades/all?mint=${mint}&offset=0&limit=${limit}&minimumSize=0`,
        `https://corsproxy.io/?${encodeURIComponent(PUMP)}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent(PUMP)}`,
      ];
      for (const url of urls) {
        try {
          const res = await fetch(url, { headers: { Accept: 'application/json' } });
          if (!res.ok) continue;
          const d = await res.json();
          if (Array.isArray(d) && d.length) return d;
        } catch (_) {}
      }
      return null;
    };

    const load = async (initial = false) => {
      try {
        const trades = await fetchTrades(initial ? 1000 : 50);
        if (!trades) { if (initial) setError(true); setLoading(false); return; }

        const ohlc = tradesToOHLC(trades, 60);
        if (initial) {
          series.setData(ohlc);
          startPriceRef.current = ohlc[0]?.open || basePrice;
          chart.timeScale().fitContent();
        } else {
          const newTrades = trades.filter(t => !lastFetchedIds.has(t.signature));
          if (newTrades.length) tradesToOHLC(newTrades, 60).forEach(c => series.update(c));
        }
        trades.forEach(t => lastFetchedIds.add(t.signature));

        const last = trades[0];
        if (last) {
          const p = (last.sol_amount / 1e9) / last.token_amount;
          setPrice(p);
          setPctChg(((p - startPriceRef.current) / startPriceRef.current) * 100);
        }
        setLoading(false);
      } catch { if (initial) setError(true); setLoading(false); }
    };

    load(true);
    const poll = setInterval(() => load(false), 4000);

    return () => { clearInterval(poll); window.removeEventListener('resize', onResize); chart.remove(); };
  }, [mint]);

  const isUp = pctChg >= 0;
  const fmtPrice = p => `$${p < 0.000001 ? p.toExponential(3) : p < 0.001 ? p.toFixed(8) : p < 1 ? p.toFixed(6) : p.toFixed(4)}`;

  return (
    <div className="live-chart-wrap">
      <div className="live-chart-header">
        <span className="live-chart-price" style={{ color: isUp ? '#00d97e' : '#ff3b5c' }}>
          {fmtPrice(price)}
        </span>
        <span className="live-chart-pct" style={{ color: isUp ? '#00d97e' : '#ff3b5c' }}>
          {isUp ? '+' : ''}{pctChg.toFixed(2)}%
        </span>
        <span className="live-badge-small">LIVE</span>
      </div>
      <div style={{ position:'relative' }}>
        {loading && !error && (
          <div className="chart-loading"><div className="chart-loading-spinner" /><span>Loading chart...</span></div>
        )}
        {error && (
          <div className="chart-loading"><span style={{color:'var(--text-muted)'}}>Chart unavailable</span></div>
        )}
        <div ref={containerRef} />
      </div>
    </div>
  );
}

// ─── Real Transaction Feed (from pump.fun API) ────────────────────────────────
function RealTxFeed({ mint, ticker }) {
  const [txs,     setTxs]     = useState([]);
  const [loading, setLoading] = useState(true);
  const seenRef = useRef(new Set());

  useEffect(() => {
    const fetch$ = async () => {
      if (!mint) return;
      const PUMP = `https://frontend-api.pump.fun/trades/all?mint=${mint}&offset=0&limit=30&minimumSize=0`;
      const urls = [
        `/api/pump/trades/all?mint=${mint}&offset=0&limit=30&minimumSize=0`,
        `https://corsproxy.io/?${encodeURIComponent(PUMP)}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent(PUMP)}`,
      ];
      let trades = null;
      for (const url of urls) {
        try {
          const res = await fetch(url, { headers: { Accept: 'application/json' } });
          if (!res.ok) continue;
          const d = await res.json();
          if (Array.isArray(d) && d.length) { trades = d; break; }
        } catch (_) {}
      }
      if (!trades) return;
      const newTxs = trades
        .filter(t => !seenRef.current.has(t.signature))
        .map(t => {
          seenRef.current.add(t.signature);
          return {
            id:     t.signature,
            type:   t.is_buy ? 'buy' : 'sell',
            sol:    (t.sol_amount / 1e9).toFixed(3),
            tokens: Math.floor(t.token_amount).toLocaleString(),
            wallet: (t.user || '???').slice(0, 6),
            ticker,
            ts: new Date(t.timestamp * 1000).toLocaleTimeString('en',{hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'}),
          };
        });
      if (newTxs.length) setTxs(prev => [...newTxs, ...prev].slice(0, 40));
      setLoading(false);
    };
    fetch$();
    const iv = setInterval(fetch$, 3500);
    return () => clearInterval(iv);
  }, [mint]);

  return (
    <div className="live-tx-wrap">
      <div className="live-tx-header">
        <span className="live-tx-title">Live Transactions</span>
        <span className="live-badge-small">LIVE</span>
      </div>
      <div className="live-tx-list">
        {loading && <div style={{padding:'16px',textAlign:'center',color:'var(--text-muted)',fontSize:11}}>Fetching trades...</div>}
        {!loading && txs.length === 0 && <div style={{padding:'16px',textAlign:'center',color:'var(--text-muted)',fontSize:11}}>No trades yet</div>}
        {txs.map(tx => (
          <div key={tx.id} className={`live-tx-row live-tx-row--${tx.type}`}>
            <span className={`live-tx-type live-tx-type--${tx.type}`}>{tx.type.toUpperCase()}</span>
            <span className="live-tx-sol">{tx.sol} SOL</span>
            <span className="live-tx-tokens">{tx.tokens} {tx.ticker}</span>
            <span className="live-tx-wallet">{tx.wallet}...</span>
            <span className="live-tx-time">{tx.ts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


// ─── QR Placeholder ───────────────────────────────────────────────────────────
function QRPlaceholder() {
  const pattern = [1,1,1,0,1,1,1,1,0,1,0,1,0,1,1,1,1,0,0,1,0,0,0,0,1,1,0,1,1,1,0,1,1,1,1,1,0,1,0,0,0,1,1,1,1,0,1,1,1];
  return (
    <div className="qr-code-grid">
      {pattern.map((on, i) => <div key={i} className={on ? 'qr-dot' : ''} />)}
    </div>
  );
}

// ─── Coin Avatar (real image or letter fallback) ──────────────────────────────
const IPFS_GATEWAYS = [
  (cid) => `https://cf-ipfs.com/ipfs/${cid}`,
  (cid) => `https://cloudflare-ipfs.com/ipfs/${cid}`,
  (cid) => `https://ipfs.io/ipfs/${cid}`,
];

function CoinAvatar({ name, color, size = 48, imageUri }) {
  const [status,     setStatus]     = useState('loading'); // loading | ok | err
  const [gatewayIdx, setGatewayIdx] = useState(0);
  const radius = Math.round(size * 0.18);

  // Extract CID so we can retry with different gateways
  const cid = imageUri?.match(/\/ipfs\/(.+)/)?.[1] || null;
  const currentSrc = cid
    ? IPFS_GATEWAYS[Math.min(gatewayIdx, IPFS_GATEWAYS.length - 1)](cid)
    : imageUri;

  // Reset when imageUri changes
  useEffect(() => {
    if (imageUri) { setStatus('loading'); setGatewayIdx(0); }
    else setStatus('err');
  }, [imageUri]);

  const onError = () => {
    if (cid && gatewayIdx < IPFS_GATEWAYS.length - 1) {
      // Try next gateway
      setGatewayIdx(g => g + 1);
    } else {
      setStatus('err');
    }
  };

  const baseStyle = {
    width: size, height: size, borderRadius: radius,
    flexShrink: 0, overflow: 'hidden', position: 'relative',
  };

  if (!imageUri || status === 'err') {
    // Letter fallback
    return (
      <div style={{
        ...baseStyle,
        background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)', fontWeight: 800,
        fontSize: size * 0.42, color: '#fff', letterSpacing: '-1px',
        border: '2px solid rgba(255,255,255,0.08)',
      }}>
        {name ? name[0].toUpperCase() : '?'}
      </div>
    );
  }

  return (
    <div style={{ ...baseStyle, border: '2px solid rgba(255,255,255,0.12)' }}>
      {/* skeleton shown while loading */}
      {status === 'loading' && (
        <div style={{
          position:'absolute', inset:0,
          background:'linear-gradient(90deg,#1a1a1a 25%,#242424 50%,#1a1a1a 75%)',
          backgroundSize:'200% 100%',
          animation:'shimmer 1.2s infinite',
        }} />
      )}
      <img
        key={currentSrc}
        src={currentSrc}
        alt={name}
        style={{
          width:'100%', height:'100%', objectFit:'cover', display:'block',
          opacity: status === 'ok' ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
        onLoad={() => setStatus('ok')}
        onError={onError}
      />
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const GRADIENTS = [
  'linear-gradient(135deg,#1a2a1a,#0d1f10)',
  'linear-gradient(135deg,#1a1020,#0d0a18)',
  'linear-gradient(135deg,#1a1510,#120e08)',
  'linear-gradient(135deg,#0f1a20,#081218)',
  'linear-gradient(135deg,#1a1010,#180808)',
  'linear-gradient(135deg,#101020,#080818)',
  'linear-gradient(135deg,#1f1505,#140e02)',
  'linear-gradient(135deg,#1a0020,#0f0015)',
];
const ACOLORS = ['#1a6b2a','#4a1a8a','#8a4a1a','#1a4a8a','#8a1a1a','#1a3a6a','#6a1a4a','#3a6a1a'];

// ─── Pump.fun Data Utilities ──────────────────────────────────────────────────
const fmtMC = v => {
  if (!v) return '$0';
  if (v >= 1e6) return `$${(v/1e6).toFixed(2)}M`;
  if (v >= 1e3) return `$${(v/1e3).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
};

const fmtAgo = ts => {
  const s = Math.floor((Date.now() - ts * 1000) / 1000);
  if (s < 60)   return `${s}s`;
  if (s < 3600) return `${Math.floor(s/60)}m`;
  if (s < 86400)return `${Math.floor(s/3600)}h`;
  return `${Math.floor(s/86400)}d`;
};

// Deterministic spark from mint string
const mintSpark = mint => {
  const nums = []; let v = 5;
  for (let i = 0; i < 14; i++) {
    v = Math.max(1, v + ((mint.charCodeAt(i % mint.length) % 7) - 3));
    nums.push(v);
  }
  return nums;
};

// OHLC candles from raw pump.fun trades
const tradesToOHLC = (trades, intervalSecs = 60) => {
  if (!trades?.length) return [];
  const sorted = [...trades].sort((a,b) => a.timestamp - b.timestamp);
  const map = new Map();
  sorted.forEach(t => {
    if (!t.sol_amount || !t.token_amount) return;
    const price = (t.sol_amount / 1e9) / t.token_amount;
    const bucket = Math.floor(t.timestamp / intervalSecs) * intervalSecs;
    if (!map.has(bucket)) {
      map.set(bucket, { time: bucket, open: price, high: price, low: price, close: price });
    } else {
      const b = map.get(bucket);
      b.high  = Math.max(b.high, price);
      b.low   = Math.min(b.low,  price);
      b.close = price;
    }
  });
  return [...map.values()].sort((a,b) => a.time - b.time);
};

// Normalize any IPFS / pump.fun CDN image URI to a reliable URL
const normalizeImage = (uri) => {
  if (!uri) return null;
  // Already a direct HTTP(S) URL that isn't IPFS gateway → use as-is
  if (uri.startsWith('http') && !uri.includes('/ipfs/')) return uri;
  // Extract the raw CID from any IPFS gateway URL
  const ipfsMatch = uri.match(/\/ipfs\/(.+)/);
  if (ipfsMatch) {
    const cid = ipfsMatch[1];
    // Use Cloudflare's reliable gateway
    return `https://cf-ipfs.com/ipfs/${cid}`;
  }
  // ipfs:// scheme
  if (uri.startsWith('ipfs://')) {
    return `https://cf-ipfs.com/ipfs/${uri.slice(7)}`;
  }
  return uri;
};

// Transform pump.fun API coin → our internal format
const transformCoin = (c, i) => ({
  id:          c.mint,
  mint:        c.mint,
  name:        c.name || 'Unknown',
  ticker:      c.symbol || '???',
  mc:          fmtMC(c.usd_market_cap),
  mcVal:       c.usd_market_cap || 0,
  creator:     (c.creator || '').slice(0,6),
  timeAgo:     fmtAgo(c.created_timestamp),
  timeDir:     'up',
  desc:        c.description || '',
  spark:       mintSpark(c.mint),
  gradient:    GRADIENTS[i % GRADIENTS.length],
  avatarColor: ACOLORS[i % ACOLORS.length],
  imageUri:    normalizeImage(c.image_uri),
  category:    'movers',
  isLive:      false,
  vol5m:       parseFloat((Math.random()*80+1).toFixed(1)),
  txPerMin:    parseFloat((Math.random()*15+0.2).toFixed(1)),
  basePrice:   c.usd_market_cap && c.total_supply ? c.usd_market_cap / c.total_supply : 0.0001,
});


const ALL_COINS = [
  { id:1,  name:'Peace Frog',      ticker:'PEACE', mc:'$1.63M', mcVal:1630000,  creator:'DFeZ3V',    timeAgo:'2h',  timeDir:'up',   desc:'Peace, love, and good vibes only.',                      spark:[5,6,5,7,6,8,7,9,8,10,9,11],    gradient:GRADIENTS[0], avatarColor:ACOLORS[0], category:'movers',    isLive:false, vol5m:18.4,  txPerMin:3.2, basePrice:0.00412 },
  { id:2,  name:'UP ONLY',         ticker:'UPONLY',mc:'$184K',  mcVal:184000,   creator:'momentummm',timeAgo:'1y',  timeDir:'down', desc:'WE GO UP.',                                              spark:[10,8,9,7,11,6,8,5,7,4,6,3],    gradient:GRADIENTS[1], avatarColor:ACOLORS[1], category:'new',       isLive:false, vol5m:2.1,   txPerMin:0.4, basePrice:0.00021 },
  { id:3,  name:'Panchi',          ticker:'PUNCH', mc:'$7.26M', mcVal:7260000,  creator:'lspfi',     timeAgo:'2mo', timeDir:'up',   desc:'Punch through the noise. Street fighter vibes only.',    spark:[8,9,8,11,10,14,12,15,13,16,14,17],gradient:GRADIENTS[2],avatarColor:ACOLORS[2], category:'movers',    isLive:false, vol5m:42.7,  txPerMin:7.1, basePrice:0.00726 },
  { id:4,  name:'Long Live Memes', ticker:'LLM',   mc:'$14.7K', mcVal:14700,    creator:'bwamJz',    timeAgo:'2m',  timeDir:'up',   desc:'Memes are the universal language of the internet.',      spark:[3,2,4,3,5,4,6,5,7,6,8,10],    gradient:GRADIENTS[3], avatarColor:ACOLORS[3], category:'live',      isLive:true,  vol5m:5.8,   txPerMin:1.9, basePrice:0.0000147 },
  { id:5,  name:'Mega Asset',      ticker:'M',     mc:'$4.11K', mcVal:4110,     creator:'DuQD5N',    timeAgo:'9m',  timeDir:'up',   desc:'Global standard for meme assets.',                       spark:[1,2,1,3,2,4,3,5,4,6,5,7],     gradient:GRADIENTS[4], avatarColor:ACOLORS[4], category:'new',       isLive:false, vol5m:0.9,   txPerMin:0.2, basePrice:0.0000041 },
  { id:6,  name:'Unc Mode',        ticker:'UNC',   mc:'$12.3M', mcVal:12300000, creator:'fibs',      timeAgo:'4d',  timeDir:'down', desc:'unc mode activated. stay in the trenches.',              spark:[14,12,15,11,13,10,12,9,11,8,10,7],gradient:GRADIENTS[5],avatarColor:ACOLORS[5], category:'oldest',    isLive:false, vol5m:31.2,  txPerMin:5.4, basePrice:0.01234 },
  { id:7,  name:'Galaxy Brain',    ticker:'GBRAIN',mc:'$920K',  mcVal:920000,   creator:'xv9zk',     timeAgo:'6h',  timeDir:'up',   desc:'Thinking beyond the curve.',                             spark:[2,4,3,6,5,8,7,10,9,12,11,14],  gradient:GRADIENTS[6], avatarColor:ACOLORS[6], category:'agents',    isLive:false, vol5m:9.3,   txPerMin:2.1, basePrice:0.00092 },
  { id:8,  name:'NotInEmp',        ticker:'NIE',   mc:'$34.5M', mcVal:34500000, creator:'tr00per',   timeAgo:'12h', timeDir:'up',   desc:'You will be unemployed. Be happy.',                      spark:[20,18,22,19,25,21,28,24,30,27,32,35],gradient:GRADIENTS[7],avatarColor:ACOLORS[7],category:'marketcap', isLive:true,  vol5m:187.6, txPerMin:28.3,basePrice:0.03451 },
  { id:9,  name:'Tung Coin',       ticker:'TUNG',  mc:'$3.62M', mcVal:3620000,  creator:'noodleX',   timeAgo:'3d',  timeDir:'down', desc:'Has returned to rot our feeds once again.',              spark:[16,14,15,12,13,11,12,10,11,9,10,8],gradient:GRADIENTS[0],avatarColor:ACOLORS[1], category:'lasttrade', isLive:false, vol5m:14.2,  txPerMin:2.8, basePrice:0.00362 },
  { id:10, name:'Pumpcade',        ticker:'PCADE', mc:'$41.6M', mcVal:41600000, creator:'jumpfnd',   timeAgo:'1d',  timeDir:'up',   desc:'Closes $5M round backed by Jump, Foundation Capital.',   spark:[5,8,7,12,10,16,14,20,18,24,22,28],gradient:GRADIENTS[1],avatarColor:ACOLORS[0], category:'marketcap', isLive:false, vol5m:241.9, txPerMin:35.7,basePrice:0.04162 },
  { id:11, name:'Boob Coin',       ticker:'BOOB',  mc:'$2.43M', mcVal:2430000,  creator:'anon99',    timeAgo:'5h',  timeDir:'up',   desc:'Is crypto the breast thing to happen?',                  spark:[8,10,9,11,10,12,11,13,12,14,13,15],gradient:GRADIENTS[7],avatarColor:ACOLORS[3],category:'mayhem',    isLive:false, vol5m:7.6,   txPerMin:1.4, basePrice:0.00243 },
  { id:12, name:'Dog Shield',      ticker:'DSHLD', mc:'$2.79M', mcVal:2790000,  creator:'krypt0s',   timeAgo:'2d',  timeDir:'down', desc:'My sword and shield against the world.',                 spark:[12,10,11,9,10,8,9,7,8,6,7,5],  gradient:GRADIENTS[4], avatarColor:ACOLORS[2], category:'lastreply', isLive:false, vol5m:11.1,  txPerMin:1.9, basePrice:0.00279 },
];


const CHAT_INIT = [
  { id:1, role:'support', text:'Hey! Welcome to Flip Launchpad support. How can I help you today?' },
  { id:2, role:'support', text:'You can ask about coins, wallets, trading, or anything else.' },
];
const CHAT_REPLIES = [
  'Great question! Please check our FAQ section for more details.',
  'Our team is on it! Typical response time is under 24 hours.',
  'You can connect your Phantom wallet by clicking Sign In.',
  'Trading fees are 1% per transaction on Flip Launchpad.',
  'Coins graduate to the DEX at $69K market cap automatically.',
  'Thank you for reaching out. Is there anything else I can help with?',
];

const TERMINAL_LINES = [
  { t:'00:01', type:'buy',  text:'BUY  0.5 SOL  →  PEACE   @ $0.0041' },
  { t:'00:03', type:'sell', text:'SELL 1.2 SOL  ←  UPONLY  @ $0.0002' },
  { t:'00:07', type:'buy',  text:'BUY  2.0 SOL  →  LLM     @ $0.0000087' },
  { t:'00:12', type:'buy',  text:'BUY  0.8 SOL  →  PCADE   @ $0.0412' },
  { t:'00:15', type:'sell', text:'SELL 3.0 SOL  ←  UNC     @ $0.0123' },
  { t:'00:19', type:'buy',  text:'BUY  1.5 SOL  →  NIE     @ $0.0345' },
  { t:'00:22', type:'sell', text:'SELL 0.4 SOL  ←  GBRAIN  @ $0.0009' },
  { t:'00:28', type:'buy',  text:'BUY  5.0 SOL  →  TUNG    @ $0.0036' },
];

const NAV = [
  { icon:'Home',          label:'Home',     id:'home' },
  { icon:'Radio',         label:'Live',     id:'live',     dot:true },
  { icon:'HelpCircle',    label:'Support',  id:'support' },
  { icon:'MessageSquare', label:'Chat',     id:'chat' },
  { icon:'Terminal',      label:'Terminal', id:'terminal' },
  { icon:'MoreHorizontal',label:'More',     id:'more' },
];

const FILTER_TABS = [
  { icon:'TrendingUp', label:'Movers',     id:'movers' },
  { icon:'Zap',        label:'Agents',     id:'agents' },
  { icon:'Radio',      label:'Live',       id:'live' },
  { icon:'Star',       label:'New',        id:'new' },
  { icon:'Flame',      label:'Market cap', id:'marketcap' },
  { icon:'Shuffle',    label:'Mayhem',     id:'mayhem' },
  { icon:'Clock',      label:'Oldest',     id:'oldest' },
  { icon:'Eye',        label:'Last reply', id:'lastreply' },
  { icon:'Repeat',     label:'Last trade', id:'lasttrade' },
];

// ─── Modal Wrapper ────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose}><Icons.X /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

// ─── Sign In ──────────────────────────────────────────────────────────────────
function SignInModal({ onClose, onSignIn }) {
  const [email, setEmail] = useState('');
  const [pass, setPass]   = useState('');
  const [err, setErr]     = useState('');
  const submit = () => {
    if (!email || !pass) { setErr('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setErr('Enter a valid email address.'); return; }
    onSignIn(email); onClose();
  };
  return (
    <Modal title="Sign in to Flip" onClose={onClose}>
      <div className="form-group">
        <label className="form-label">Email</label>
        <div className="form-input-wrap">
          <span className="form-icon"><Icons.User /></span>
          <input className="form-input" type="email" placeholder="you@example.com"
            value={email} onChange={e => { setEmail(e.target.value); setErr(''); }} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Password</label>
        <div className="form-input-wrap">
          <span className="form-icon"><Icons.Lock /></span>
          <input className="form-input" type="password" placeholder="••••••••"
            value={pass} onChange={e => { setPass(e.target.value); setErr(''); }} onKeyDown={e => e.key==='Enter'&&submit()} />
        </div>
      </div>
      {err && <div className="form-error">{err}</div>}
      <button className="form-submit" onClick={submit}>Sign In</button>
      <div className="form-divider">or connect wallet</div>
      <button className="form-wallet-btn" onClick={() => { onSignIn('wallet_user'); onClose(); }}>
        <Icons.Wallet /> Connect Wallet
      </button>
    </Modal>
  );
}

// ─── Create Coin ──────────────────────────────────────────────────────────────
function CreateCoinModal({ onClose, onCreate }) {
  const [name,   setName]   = useState('');
  const [ticker, setTicker] = useState('');
  const [desc,   setDesc]   = useState('');
  const [supply, setSupply] = useState('1000000000');
  const [err,    setErr]    = useState('');
  const [img,    setImg]    = useState(null);
  const fileRef = useRef();

  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => setImg(ev.target.result);
    r.readAsDataURL(file);
  };

  const submit = () => {
    if (!name.trim())        { setErr('Coin name is required.'); return; }
    if (!ticker.trim())      { setErr('Ticker symbol is required.'); return; }
    if (ticker.length > 8)   { setErr('Ticker must be 8 characters or less.'); return; }
    onCreate({ name: name.trim(), ticker: ticker.trim().toUpperCase(), desc: desc.trim(), supply });
    onClose();
  };

  return (
    <Modal title="Create a new coin" onClose={onClose}>
      <div className="create-img-upload" onClick={() => fileRef.current.click()}>
        {img
          ? <img src={img} alt="preview" className="create-img-preview" />
          : <><Icons.Upload /><span>Upload coin image</span></>
        }
        <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={handleFile} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Coin Name *</label>
          <div className="form-input-wrap">
            <input className="form-input" placeholder="e.g. Moon Frog"
              value={name} onChange={e => { setName(e.target.value); setErr(''); }} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Ticker *</label>
          <div className="form-input-wrap">
            <input className="form-input" placeholder="MFROG" maxLength={8}
              value={ticker} onChange={e => { setTicker(e.target.value.toUpperCase()); setErr(''); }} />
          </div>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" rows={3} placeholder="Describe your coin..."
          value={desc} onChange={e => setDesc(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Total Supply</label>
        <div className="form-input-wrap">
          <input className="form-input" type="number" value={supply}
            onChange={e => setSupply(e.target.value)} />
        </div>
      </div>
      <div className="create-fee-notice">
        <Icons.Bolt /> Creation fee: <strong>0.02 SOL</strong>
      </div>
      {err && <div className="form-error">{err}</div>}
      <button className="form-submit" onClick={submit}>Launch Coin</button>
    </Modal>
  );
}

// ─── Coin Detail ──────────────────────────────────────────────────────────────
function CoinDetailModal({ coin, onClose }) {
  const [buyAmt,  setBuyAmt]  = useState('0.1');
  const [sellAmt, setSellAmt] = useState('0.1');
  const [side,    setSide]    = useState('buy');   // 'buy' | 'sell'
  const [done,    setDone]    = useState('');
  const [vol5m,   setVol5m]   = useState(coin.vol5m);
  const [txCount, setTxCount] = useState(0);
  const trend = coin.timeDir === 'up' ? 1 : -1;

  // update volume counter live
  useEffect(() => {
    const iv = setInterval(() => {
      setVol5m(v => parseFloat((v + Math.random() * 0.4).toFixed(2)));
      setTxCount(n => n + 1);
    }, 1400);
    return () => clearInterval(iv);
  }, []);

  const amt = side === 'buy' ? buyAmt : sellAmt;
  const estTokens = (parseFloat(amt || 0) / coin.basePrice).toFixed(0);

  const execute = () => {
    setDone(side);
    setTimeout(() => setDone(''), 2500);
  };

  return (
    <Modal title={`${coin.name} (${coin.ticker})`} onClose={onClose}>
      {/* header */}
      <div className="detail-header">
        <CoinAvatar name={coin.name} color={coin.avatarColor} size={48} />
        <div style={{flex:1}}>
          <div style={{display:'flex', alignItems:'center', gap:10, flexWrap:'wrap'}}>
            <span className="detail-name">{coin.name}</span>
            <span className="detail-ticker-badge">{coin.ticker}</span>
            {coin.isLive && <span className="live-badge" style={{position:'static'}}>LIVE</span>}
          </div>
          <div className="detail-meta">by {coin.creator} · {coin.timeAgo} ago</div>
        </div>
        <div className="detail-stats-mini">
          <div className="detail-stat"><span className="detail-stat-label">Mkt Cap</span><span className="detail-stat-val">{coin.mc}</span></div>
          <div className="detail-stat"><span className="detail-stat-label">Vol 5m</span><span className="detail-stat-val accent">{vol5m.toFixed(1)} SOL</span></div>
          <div className="detail-stat"><span className="detail-stat-label">Tx/min</span><span className="detail-stat-val">{(coin.txPerMin + txCount * 0.01).toFixed(1)}</span></div>
        </div>
      </div>

      {/* live TradingView chart */}
      {coin.mint
        ? <TradingViewChart mint={coin.mint} basePrice={coin.basePrice} />
        : <LiveCandlestickChart baseData={coin.spark} seed={coin.id * 13} basePrice={coin.basePrice} trend={trend} />
      }

      {/* live tx feed */}
      {coin.mint
        ? <RealTxFeed mint={coin.mint} ticker={coin.ticker} />
        : <RealTxFeed mint={null} ticker={coin.ticker} />
      }

      {/* trade panel */}
      <div className="detail-trade">
        <div className="trade-side-tabs">
          <button className={`trade-side-btn${side==='buy'?' trade-side-btn--buy':''}`} onClick={() => { setSide('buy'); setDone(''); }}>Buy</button>
          <button className={`trade-side-btn${side==='sell'?' trade-side-btn--sell':''}`} onClick={() => { setSide('sell'); setDone(''); }}>Sell</button>
        </div>

        <div className="detail-trade-row" style={{marginTop:10}}>
          <div className="form-input-wrap" style={{flex:1}}>
            <input className="form-input" type="number"
              value={side === 'buy' ? buyAmt : sellAmt}
              placeholder="SOL amount"
              onChange={e => side==='buy' ? setBuyAmt(e.target.value) : setSellAmt(e.target.value)}
            />
            <span style={{color:'var(--text-muted)',fontSize:11,paddingRight:8,flexShrink:0}}>SOL</span>
          </div>
          <button className="detail-buy-btn"
            style={{ background: done ? '#00cc66' : side==='buy' ? 'var(--accent)' : 'var(--red)', color: done||side==='buy'?'#000':'#fff' }}
            onClick={execute}>
            {done ? (done==='buy'?'Bought!':'Sold!') : side==='buy' ? 'Buy' : 'Sell'}
          </button>
        </div>

        <div style={{display:'flex',justifyContent:'space-between',fontSize:10,color:'var(--text-muted)',marginTop:8}}>
          <span>~ {isNaN(estTokens)?0:Number(estTokens).toLocaleString()} {coin.ticker}</span>
          <span>Price: ${coin.basePrice.toFixed(coin.basePrice < 0.001 ? 8 : 6)}</span>
        </div>

        <div className="quick-amounts">
          {['0.1','0.5','1','5'].map(v => (
            <button key={v} className="quick-amt-btn"
              onClick={() => side==='buy' ? setBuyAmt(v) : setSellAmt(v)}>
              {v} SOL
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// ─── Voice Modal ──────────────────────────────────────────────────────────────
function VoiceModal({ onClose }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const toggle = () => {
    if (!listening) {
      setListening(true);
      setTimeout(() => setTranscript('Searching for coins...'), 1000);
      setTimeout(() => setTranscript('"Peace Frog" — showing results...'), 2200);
      setTimeout(() => setListening(false), 3000);
    } else {
      setListening(false);
      setTranscript('');
    }
  };
  return (
    <Modal title="Voice Search" onClose={onClose}>
      <div className="voice-center">
        <div className={`voice-orb${listening ? ' voice-orb--active' : ''}`} onClick={toggle}>
          <Icons.Mic />
        </div>
        <p className="voice-hint">{listening ? 'Listening...' : 'Tap to speak'}</p>
        {transcript && <p className="voice-transcript">{transcript}</p>}
      </div>
    </Modal>
  );
}

// ─── Coin Card ────────────────────────────────────────────────────────────────
function CoinCard({ coin, onClick }) {
  const isUp = coin.spark[coin.spark.length - 1] >= coin.spark[0];
  return (
    <div className="coin-card" onClick={() => onClick && onClick(coin)}>
      <div className="coin-card-visual" style={{ background: coin.gradient }}>
        {/* large centered pfp */}
        <div className="card-pfp">
          <CoinAvatar name={coin.name} color={coin.avatarColor} size={64} imageUri={coin.imageUri} />
        </div>
        {coin.isLive && <div className="live-badge">LIVE</div>}
        {/* mini chart strip at bottom */}
        <div className="card-chart-strip">
          <CandlestickChart data={coin.spark} height={36} width={160} seed={(typeof coin.id === 'number' ? coin.id : 1) * 77} mini />
        </div>
      </div>
      <div className="coin-card-body">
        <div className="coin-name-row">
          <span className="coin-name">{coin.name}</span>
          <span className="coin-ticker">{coin.ticker}</span>
        </div>
        <div className="coin-mc">{coin.mc} MC</div>
        <div className="coin-meta">
          <div className="coin-meta-avatar" style={{ background: coin.avatarColor + '33' }}>
            <Icons.User />
          </div>
          <span>{coin.creator}</span>
          <div className="coin-time">
            <span style={{ color: isUp ? '#00ff88' : '#ff3b5c', display:'flex', alignItems:'center' }}>
              {isUp ? <Icons.ArrowUp /> : <Icons.ArrowDown />}
            </span>
            {coin.timeAgo}
          </div>
        </div>
        {coin.desc && <div className="coin-desc">{coin.desc}</div>}
      </div>
    </div>
  );
}

// ─── Hot Coins Table ──────────────────────────────────────────────────────────
function HotCoinsTable({ coins, onCoinClick }) {
  const [stats, setStats] = useState(() =>
    coins.map(c => ({ id: c.id, vol: c.vol5m, tx: c.txPerMin, pct: (Math.random()*40-5).toFixed(1) }))
  );

  useEffect(() => {
    const iv = setInterval(() => {
      setStats(prev => prev.map(s => ({
        ...s,
        vol: parseFloat((s.vol + Math.random() * 0.6 - 0.1).toFixed(1)),
        tx:  parseFloat((s.tx  + (Math.random() * 0.4 - 0.1)).toFixed(1)),
      })));
    }, 1500);
    return () => clearInterval(iv);
  }, []);

  const sorted = [...coins]
    .map(c => ({ ...c, ...stats.find(s => s.id === c.id) }))
    .sort((a, b) => b.vol - a.vol)
    .slice(0, 8);

  return (
    <div className="hot-table-wrap">
      <div className="section-header">
        <h2 className="section-title">Hot Right Now</h2>
        <span className="live-badge-small">LIVE</span>
      </div>
      <div className="hot-table">
        <div className="hot-table-head">
          <span>#</span><span>Coin</span><span>Vol 5m</span><span>Tx/min</span><span>Mkt Cap</span><span>Change</span>
        </div>
        {sorted.map((coin, i) => {
          const pct   = parseFloat(coin.pct || 0);
          const isUp  = pct >= 0;
          return (
            <div key={coin.id} className="hot-table-row" onClick={() => onCoinClick(coin)}>
              <span className="hot-rank">{i + 1}</span>
              <span className="hot-coin-cell">
                <CoinAvatar name={coin.name} color={coin.avatarColor} size={26} imageUri={coin.imageUri} />
                <span className="hot-coin-info">
                  <span className="hot-coin-name">{coin.name}</span>
                  <span className="hot-coin-ticker">{coin.ticker}</span>
                </span>
              </span>
              <span className="hot-vol">
                <span className="hot-vol-bar-wrap">
                  <span className="hot-vol-bar" style={{ width: `${Math.min((coin.vol / sorted[0].vol) * 100, 100)}%` }} />
                </span>
                {coin.vol.toFixed(1)} SOL
              </span>
              <span className="hot-tx">{coin.tx.toFixed(1)}/min</span>
              <span className="hot-mc">{coin.mc}</span>
              <span className="hot-pct" style={{ color: isUp ? '#00d97e' : '#ff3b5c' }}>
                {isUp ? '+' : ''}{pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Page: Live ───────────────────────────────────────────────────────────────
function LivePage({ coins, onCoinClick }) {
  const liveCoins = coins.filter(c => c.isLive);
  return (
    <div className="page-content">
      <div className="section-header">
        <h2 className="section-title">Live Now</h2>
        <div className="live-count-badge">{liveCoins.length} active</div>
      </div>
      <div className="live-feed">
        {TERMINAL_LINES.map((line, i) => (
          <div key={i} className={`live-feed-row live-feed-row--${line.type}`} style={{animationDelay:`${i*0.07}s`}}>
            <span className="live-feed-time">{line.t}</span>
            <span className={`live-feed-type live-feed-type--${line.type}`}>{line.type}</span>
            <span className="live-feed-text">{line.text}</span>
          </div>
        ))}
      </div>
      {liveCoins.length > 0 && (
        <>
          <div className="section-header" style={{marginTop:28}}>
            <h2 className="section-title">Live Coins</h2>
          </div>
          <div className="coin-grid">
            {liveCoins.map(c => <CoinCard key={c.id} coin={c} onClick={onCoinClick} />)}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Page: Support ────────────────────────────────────────────────────────────
function SupportPage() {
  const faqs = [
    { q:'How do I create a coin?',             a:'Click "Create" in the top bar or "Create coin" in the sidebar. Fill in your coin name, ticker, description, and supply. A creation fee of 0.02 SOL applies.' },
    { q:'How does the bonding curve work?',    a:'Every coin uses a bonding curve. When you buy, the price increases; when you sell, it decreases. Early buyers benefit most from price appreciation.' },
    { q:'When does a coin graduate to a DEX?', a:'Once a coin reaches $69K market cap, liquidity is automatically seeded on the DEX and the bonding curve completes.' },
    { q:'Are there any trading fees?',         a:'There is a 1% fee on all trades, used to fund the platform and reward early liquidity providers.' },
    { q:'How do I connect my wallet?',         a:'Click Sign In and select "Connect Wallet". Flip supports Phantom, Backpack, and Solflare wallets on Solana.' },
    { q:'Can I get a refund?',                 a:'Trades are final and cannot be reversed — this is the nature of on-chain transactions. Please trade carefully.' },
  ];
  const [open, setOpen] = useState(null);
  return (
    <div className="page-content">
      <div className="section-header"><h2 className="section-title">Support & FAQ</h2></div>
      <div className="faq-list">
        {faqs.map((faq, i) => (
          <div key={i} className={`faq-item${open === i ? ' faq-item--open' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              {faq.q}<span className="faq-arrow">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <div className="faq-a">{faq.a}</div>}
          </div>
        ))}
      </div>
      <div className="support-contact">
        <p style={{color:'var(--text-secondary)',fontSize:13}}>Still need help?</p>
        <button className="form-submit" style={{maxWidth:200,marginTop:12}} onClick={() => alert('Support ticket submitted!')}>Contact Support</button>
      </div>
    </div>
  );
}

// ─── Page: Chat ───────────────────────────────────────────────────────────────
function ChatPage() {
  const [messages, setMessages] = useState(CHAT_INIT);
  const [input, setInput]       = useState('');
  const bottomRef = useRef();

  const send = () => {
    if (!input.trim()) return;
    const msg = { id: Date.now(), role:'user', text: input.trim() };
    setMessages(m => [...m, msg]);
    setInput('');
    setTimeout(() => {
      const reply = { id: Date.now()+1, role:'support', text: CHAT_REPLIES[Math.floor(Math.random()*CHAT_REPLIES.length)] };
      setMessages(m => [...m, reply]);
    }, 900);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages]);

  return (
    <div className="chat-page">
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`chat-msg chat-msg--${msg.role}`}>
            {msg.role === 'support' && <div className="chat-avatar"><Icons.Bolt /></div>}
            <div className="chat-bubble">{msg.text}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input-row">
        <input className="chat-input" placeholder="Type a message..."
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==='Enter' && send()} />
        <button className="chat-send-btn" onClick={send}><Icons.Send /></button>
      </div>
    </div>
  );
}

// ─── Page: Terminal ───────────────────────────────────────────────────────────
function TerminalPage() {
  const [lines,   setLines]   = useState(TERMINAL_LINES);
  const [running, setRunning] = useState(false);
  const [cmd,     setCmd]     = useState('');
  const bottomRef = useRef();
  const intervalRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [lines]);
  useEffect(() => () => clearInterval(intervalRef.current), []);

  const toggleStream = () => {
    if (!running) {
      intervalRef.current = setInterval(() => {
        const types = ['buy','sell'];
        const syms  = ['PEACE','GBRAIN','LLM','NIE','TUNG','PCADE','UNC'];
        const t = types[Math.floor(Math.random()*2)];
        const s = syms[Math.floor(Math.random()*syms.length)];
        const sol = (Math.random()*3+0.1).toFixed(2);
        const now = new Date().toLocaleTimeString('en',{hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'});
        setLines(l => [...l, { t: now, type: t, text:`${t.toUpperCase()} ${sol} SOL  ${t==='buy'?'→':'←'}  ${s}` }]);
      }, 1600);
      setRunning(true);
    } else {
      clearInterval(intervalRef.current);
      setRunning(false);
    }
  };

  const runCmd = () => {
    if (!cmd.trim()) return;
    const now = new Date().toLocaleTimeString('en',{hour12:false,hour:'2-digit',minute:'2-digit'});
    setLines(l => [...l, { t: now, type:'info', text:`> ${cmd}` }]);
    setTimeout(() => setLines(l => [...l, { t:'', type:'info', text:'Command executed. Type "help" for available commands.' }]), 300);
    setCmd('');
  };

  return (
    <div className="terminal-page">
      <div className="terminal-topbar">
        <span className="terminal-title">// FLIP TERMINAL</span>
        <button className={`terminal-stream-btn${running ? ' terminal-stream-btn--on' : ''}`} onClick={toggleStream}>
          {running ? 'Stop Stream' : 'Start Live Stream'}
        </button>
      </div>
      <div className="terminal-output">
        {lines.map((l, i) => (
          <div key={i} className={`terminal-line terminal-line--${l.type}`}>
            {l.t && <span className="terminal-time">[{l.t}]</span>}
            <span>{l.text}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="terminal-input-row">
        <span className="terminal-prompt">$</span>
        <input className="terminal-input" value={cmd}
          onChange={e => setCmd(e.target.value)}
          onKeyDown={e => e.key==='Enter' && runCmd()}
          placeholder="type a command and press Enter..."
          spellCheck={false} />
      </div>
    </div>
  );
}

// ─── Page: More / Settings ────────────────────────────────────────────────────
function MorePage() {
  const [theme,     setTheme]     = useState('dark');
  const [notifs,    setNotifs]    = useState(true);
  const [slippage,  setSlippage]  = useState('0.5');
  const [saved,     setSaved]     = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="page-content">
      <div className="section-header"><h2 className="section-title">Settings</h2></div>
      <div className="settings-list">
        <div className="settings-row">
          <div>
            <div className="settings-label">Theme</div>
            <div className="settings-sub">Interface appearance</div>
          </div>
          <div className="settings-toggle-group">
            {['dark','light'].map(t => (
              <button key={t} className={`settings-toggle${theme===t?' settings-toggle--active':''}`}
                onClick={() => setTheme(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Notifications</div>
            <div className="settings-sub">Get alerts for trades and launches</div>
          </div>
          <div className={`toggle-switch${notifs?' toggle-switch--on':''}`} onClick={() => setNotifs(n => !n)}>
            <div className="toggle-knob" />
          </div>
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Slippage Tolerance</div>
            <div className="settings-sub">Max allowed price slippage per trade</div>
          </div>
          <div className="form-input-wrap" style={{width:100}}>
            <input className="form-input" value={slippage}
              onChange={e => setSlippage(e.target.value)} style={{textAlign:'right'}} />
            <span style={{color:'var(--text-muted)',fontSize:11,paddingRight:8}}>%</span>
          </div>
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Version</div>
            <div className="settings-sub">Flip Launchpad v1.0.0</div>
          </div>
          <span style={{color:'var(--accent)',fontSize:11,fontFamily:'var(--font-mono)'}}>Latest</span>
        </div>
      </div>
      <button className="form-submit" style={{maxWidth:160,marginTop:20}} onClick={save}>
        {saved ? 'Saved!' : 'Save Settings'}
      </button>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeNav,    setActiveNav]    = useState('home');
  const [activeFilter, setActiveFilter] = useState('movers');
  const [searchValue,  setSearchValue]  = useState('');
  const [modal,        setModal]        = useState(null);
  const [user,         setUser]         = useState(null);
  const [bannerOn,     setBannerOn]     = useState(true);
  const [viewMode,     setViewMode]     = useState('grid');
  const [coins,        setCoins]        = useState(ALL_COINS);
  const [apiCoins,     setApiCoins]     = useState([]);
  const [apiLoading,   setApiLoading]   = useState(true);
  const trendRef = useRef(null);

  // ── Fetch real coins from pump.fun ──
  useEffect(() => {
    const PUMP = 'https://frontend-api.pump.fun/coins?offset=0&limit=48&sort=last_trade_timestamp&order=DESC&includeNsfw=false';

    const tryFetch = async (url) => {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) throw new Error('Empty');
      return data;
    };

    const fetchCoins = async () => {
      const urls = [
        '/api/pump/coins?offset=0&limit=48&sort=last_trade_timestamp&order=DESC&includeNsfw=false',
        `https://corsproxy.io/?${encodeURIComponent(PUMP)}`,
        `https://api.allorigins.win/raw?url=${encodeURIComponent(PUMP)}`,
        `https://thingproxy.freeboard.io/fetch/${PUMP}`,
      ];

      for (const url of urls) {
        try {
          const data = await tryFetch(url);
          const transformed = data.map(transformCoin);
          setApiCoins(transformed);
          setCoins(transformed);
          setApiLoading(false);
          return; // success — stop trying
        } catch (e) {
          console.warn('pump.fun fetch attempt failed:', e.message);
        }
      }
      // All failed — keep static demo data
      setApiLoading(false);
    };

    fetchCoins();
    const iv = setInterval(fetchCoins, 20000);
    return () => clearInterval(iv);
  }, []);

  const scrollTrend = dir => trendRef.current?.scrollBy({ left: dir * 240, behavior:'smooth' });

  const handleCreate = newCoin => {
    const created = {
      ...newCoin,
      id: Date.now(), mc:'$0', mcVal:0,
      creator: user ? user.split('@')[0] : 'you',
      timeAgo:'just now', timeDir:'up',
      spark:[1,1,1,1,1,1,1,1,1,1,1,1],
      gradient: GRADIENTS[Math.floor(Math.random()*GRADIENTS.length)],
      avatarColor: ACOLORS[Math.floor(Math.random()*ACOLORS.length)],
      imageUri: null,
      category:'new', isLive:false,
      vol5m:0, txPerMin:0, basePrice:0.0001,
    };
    setCoins(c => [created, ...c]);
    setActiveNav('home');
    setActiveFilter('new');
  };

  // Top 6 by last trade for trending
  const trendingCoins = coins.slice(0, 6);

  const filteredCoins = (() => {
    let list = [...coins];
    if (activeFilter === 'marketcap') list.sort((a,b) => b.mcVal - a.mcVal);
    else if (activeFilter === 'oldest') list.sort((a,b) => a.id - b.id);
    else if (activeFilter === 'live')   list = list.filter(c => c.isLive);
    else if (!['movers','mayhem'].includes(activeFilter))
      list = list.filter(c => c.category === activeFilter || c.category === 'movers');
    if (searchValue)
      list = list.filter(c =>
        c.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        c.ticker.toLowerCase().includes(searchValue.toLowerCase())
      );
    return list;
  })();

  const openCoin = coin => setModal({ type:'coin', coin });

  const renderMain = () => {
    if (activeNav === 'live')     return <LivePage coins={coins} onCoinClick={openCoin} />;
    if (activeNav === 'support')  return <SupportPage />;
    if (activeNav === 'chat')     return <ChatPage />;
    if (activeNav === 'terminal') return <TerminalPage />;
    if (activeNav === 'more')     return <MorePage />;

    return (
      <div className="page-content">
        {/* Trending */}
        <div className="section-header">
          <h2 className="section-title">Trending now</h2>
          <div className="section-arrows">
            <button className="arrow-btn" onClick={() => scrollTrend(-1)}><Icons.ChevronLeft /></button>
            <button className="arrow-btn" onClick={() => scrollTrend(1)}><Icons.ChevronRight /></button>
          </div>
        </div>
        <div className="trending-scroll" ref={trendRef}>
          <div className="trending-track">
            {trendingCoins.map(coin => (
              <div className="trending-card" key={coin.id} onClick={() => openCoin(coin)}>
                <div className="trending-card-visual" style={{ background: coin.gradient }}>
                  {/* large centered pfp */}
                  <div className="trending-pfp">
                    <CoinAvatar name={coin.name} color={coin.avatarColor} size={72} imageUri={coin.imageUri} />
                  </div>
                  {/* mini chart strip at bottom */}
                  <div className="trending-chart-strip">
                    <CandlestickChart data={coin.spark} height={44} width={220} seed={coin.id * 31} mini />
                  </div>
                </div>
                <div className="trending-overlay">
                  <div className="trending-mc">{coin.mc}</div>
                  <div className="trending-ticker">
                    <span>{coin.name}</span>
                    <span style={{opacity:0.5}}>{coin.ticker}</span>
                  </div>
                </div>
                <div className="trending-desc">{coin.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hot Right Now */}
        <HotCoinsTable coins={coins} onCoinClick={openCoin} />

        {/* Explore */}
        <div className="explore-section">
          <div className="section-header">
            <h2 className="section-title">Explore coins</h2>
          </div>
          <div className="filter-row">
            <div className="filter-tabs">
              {FILTER_TABS.map(tab => {
                const Icon = Icons[tab.icon];
                return (
                  <button key={tab.id}
                    className={`filter-tab${tab.id === activeFilter ? ' active' : ''}`}
                    onClick={() => setActiveFilter(tab.id)}>
                    {Icon && <span className="filter-tab-icon"><Icon /></span>}
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="explore-tools">
              <button className={`tool-btn${viewMode==='grid'?' tool-btn--active':''}`}
                onClick={() => setViewMode('grid')} title="Grid view"><Icons.Grid /></button>
              <button className={`tool-btn${viewMode==='list'?' tool-btn--active':''}`}
                onClick={() => setViewMode('list')} title="List view"><Icons.List /></button>
              <button className="tool-btn" title="Settings"><Icons.Settings /></button>
            </div>
          </div>

          {filteredCoins.length === 0
            ? <div className="empty-state">No coins match your search.</div>
            : <div className={viewMode === 'list' ? 'coin-list' : 'coin-grid'}>
                {filteredCoins.map(coin => <CoinCard key={coin.id} coin={coin} onClick={openCoin} />)}
              </div>
          }
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
          <img src="/logo.png" alt="Flip Logo" style={{ width:'100%', height:'100%', objectFit:'contain', borderRadius:8 }} />
        </div>
          <div className="logo-text">Flip<span>Launchpad</span></div>
        </div>
        <nav className="sidebar-nav">
          {NAV.map(item => {
            const Icon = Icons[item.icon];
            return (
              <div key={item.id}
                className={`nav-item${item.id === activeNav ? ' active' : ''}`}
                onClick={() => setActiveNav(item.id)}>
                <span className="nav-icon">{Icon && <Icon />}</span>
                {item.label}
                {item.dot && <span className="nav-live-dot" />}
              </div>
            );
          })}
        </nav>
        <button className="sidebar-create-btn" onClick={() => setModal({ type:'create' })}>
          <Icons.Plus /> Create coin
        </button>
        <div className="sidebar-qr">
          <QRPlaceholder />
          <div className="qr-label"><strong>Flip app</strong>Scan to download</div>
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        {bannerOn && (
          <div className="top-banner">
            <Icons.Bolt /> Trade faster. Flip is better on mobile.
            <span className="banner-arrow">›</span>
            <button className="banner-close" onClick={() => setBannerOn(false)}><Icons.X /></button>
          </div>
        )}
        <header className="topbar">
          <div className="search-box">
            <span className="search-icon"><Icons.Search /></span>
            <input className="search-input" placeholder="Search for coins..."
              value={searchValue} onChange={e => setSearchValue(e.target.value)} />
            <div className="search-kbd"><span>Ctrl</span><span>K</span></div>
          </div>
          <div className="topbar-actions">
            <button className="btn-voice" onClick={() => setModal({ type:'voice' })}>
              <Icons.Mic /> Voice chat
            </button>
            <button className="btn-create" onClick={() => setModal({ type:'create' })}>
              <Icons.Plus /> Create
            </button>
            {user
              ? <div className="btn-user"><Icons.User /><span>{user.split('@')[0]}</span></div>
              : <button className="btn-signin" onClick={() => setModal({ type:'signin' })}>Sign in</button>
            }
          </div>
        </header>

        {renderMain()}
      </div>

      {/* Modals */}
      {modal?.type === 'signin' && (
        <SignInModal onClose={() => setModal(null)} onSignIn={setUser} />
      )}
      {modal?.type === 'create' && (
        <CreateCoinModal onClose={() => setModal(null)} onCreate={handleCreate} />
      )}
      {modal?.type === 'voice' && (
        <VoiceModal onClose={() => setModal(null)} />
      )}
      {modal?.type === 'coin' && (
        <CoinDetailModal coin={modal.coin} onClose={() => setModal(null)} />
      )}
    </div>
  );
}