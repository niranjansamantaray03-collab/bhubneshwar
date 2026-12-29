import React from 'react';
export default function Logo({light=false}) { return <a className={`brand ${light?'brand-light':''}`} href="/" aria-label="ParaRobo home"><span className="brand-mark">P<span>R</span></span><span className="brand-word">ParaRobo<span className="brand-dot">.</span><small>TECHNOLOGY THAT MOVES YOU FORWARD</small></span></a>; }
