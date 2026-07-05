import React from 'react'

export default function Logo() {
  return (
    <div className="logo-section">
      <img
        src="/img/LogoC.png"
        alt="Brasao de Caraguatatuba"
        className="logo-image"
      />
      <div className="logo-copy">
        <h1 className="system-title">SIGTEC</h1>
        <p className="system-desc">Portal Administrativo de Gestão</p>
      </div>
    </div>
  )
}
