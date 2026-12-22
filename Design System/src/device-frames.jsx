import React from 'react'
import { AndroidStatus } from '../../src/portfolio/AndroidStatus'

export function BrowserFrame({ src = "", label, children }) {
  return <figure className="mm-browser"><figcaption><span className="mm-browser-lights" aria-hidden="true"><i/><i/><i/></span><span aria-hidden="true">‹　›</span><span className="mm-browser-address">{label}</span><span aria-hidden="true">↗　＋</span></figcaption>{children || <img src={src} alt={label}/>}</figure>
}
export function PhoneFrame({ src = "", label, children, showTime = true, className = "" }) {
  return <figure className={("mm-phone " + className).trim()}><AndroidStatus showTime={showTime}/>{children || <img src={src} alt={label}/>}</figure>
}
