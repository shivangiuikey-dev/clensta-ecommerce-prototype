import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { UploadIcon, ArrowRight, CheckIcon } from '../components/Icons.jsx'
import DoseChip from '../components/DoseChip.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

const concerns = [
  { label: 'Dehydration', score: 62 },
  { label: 'Uneven tone', score: 48 },
  { label: 'Pore congestion', score: 35 },
  { label: 'Fine lines', score: 20 },
]

const recommended = products.filter((p) => ['p2', 'p5', 'p1', 'p10'].includes(p.id))

export default function AISkinAnalyzer() {
  const [step, setStep] = useState('upload') // upload | analyzing | result
  const [fileName, setFileName] = useState('')
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFileName(f.name)
    setStep('analyzing')
    setTimeout(() => setStep('result'), 1800)
  }

  const handleDemo = () => {
    setFileName('demo-selfie.jpg')
    setStep('analyzing')
    setTimeout(() => setStep('result'), 1800)
  }

  return (
    <div className="page-shell">
      <div className="container">
        <div className="tool-hero" style={{ marginTop: 32 }}>
          <div>
            <span className="eyebrow" style={{ color: '#C99A3E' }}>Tool 01 · AI Skin Analyzer</span>
            <h1>Turn a selfie into a titrated routine.</h1>
            <p>
              Upload a clear, makeup-free photo in daylight. Our model maps four visible
              concerns and matches each to a dosed active — no guesswork, no 12-step routines.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
              <DoseChip label="On-device style demo" variant="on-paper" />
              <DoseChip label="No data stored" variant="on-paper" />
            </div>
          </div>

          {step === 'upload' && (
            <div className="upload-zone">
              <UploadIcon />
              <p style={{ color: 'rgba(242,240,232,0.85)', margin: '12px 0 18px' }}>
                Drag a photo here, or upload one to begin
              </p>
              <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-accent" onClick={() => inputRef.current?.click()}>Upload photo</button>
                <button className="btn btn-ghost" style={{ borderColor: 'rgba(242,240,232,0.4)', color: '#fff' }} onClick={handleDemo}>
                  Try demo photo
                </button>
              </div>
            </div>
          )}

          {step === 'analyzing' && (
            <div className="upload-zone">
              <div className="progress-track" style={{ background: 'rgba(242,240,232,0.2)' }}>
                <div className="progress-fill" style={{ width: '70%', animation: 'none' }} />
              </div>
              <p style={{ color: 'rgba(242,240,232,0.85)', marginTop: 16, marginBottom: 0 }}>
                Analysing {fileName || 'your photo'}…
              </p>
            </div>
          )}

          {step === 'result' && (
            <div className="upload-zone" style={{ textAlign: 'left' }}>
              <p style={{ color: 'rgba(242,240,232,0.85)', marginBottom: 10 }}>
                <CheckIcon /> Analysis complete for {fileName}
              </p>
              <button className="btn btn-ghost btn-sm" style={{ borderColor: 'rgba(242,240,232,0.4)', color: '#fff' }} onClick={() => setStep('upload')}>
                Analyse another photo
              </button>
            </div>
          )}
        </div>

        {step !== 'result' && (
          <div className="section-tight">
            <div className="section-head">
              <div>
                <span className="eyebrow">How it works</span>
                <h2>Three steps to a matched routine</h2>
              </div>
            </div>
            <div className="value-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              <div className="step-card">
                <span className="step-index">STEP / 01</span>
                <h3 style={{ fontSize: '1.05rem' }}>Upload</h3>
                <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>A well-lit, makeup-free front-facing photo works best.</p>
              </div>
              <div className="step-card">
                <span className="step-index">STEP / 02</span>
                <h3 style={{ fontSize: '1.05rem' }}>Map concerns</h3>
                <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>We score hydration, tone, texture and visible pores.</p>
              </div>
              <div className="step-card">
                <span className="step-index">STEP / 03</span>
                <h3 style={{ fontSize: '1.05rem' }}>Get your dose</h3>
                <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>Each concern is matched to a specific active and percentage.</p>
              </div>
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="result-panel fade-up">
            <div className="section-head">
              <div>
                <span className="eyebrow">Your results</span>
                <h2>Skin concern map</h2>
              </div>
              <span className="badge new">92% confidence</span>
            </div>

            <div className="dose-diagram" style={{ marginBottom: 28 }}>
              {concerns.map((c) => (
                <div className="dose-bar-row" key={c.label}>
                  <span className="dose-bar-label">{c.label}</span>
                  <div className="dose-bar-track"><div className="dose-bar-fill" style={{ width: `${c.score}%` }} /></div>
                  <span className="dose-bar-value">{c.score}%</span>
                </div>
              ))}
            </div>

            <div className="section-head">
              <div>
                <span className="eyebrow">Matched actives</span>
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Your recommended routine</h3>
              </div>
              <Link to="/shop" className="btn btn-ghost btn-sm">View full shop <ArrowRight /></Link>
            </div>
            <div className="product-grid">
              {recommended.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
