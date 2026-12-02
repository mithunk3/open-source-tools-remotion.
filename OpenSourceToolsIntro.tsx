import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const accent = '#72F2C2';

export const OpenSourceToolsIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleProgress = spring({frame: frame - 18, fps, config: {damping: 14, stiffness: 110}});
  const subtitleProgress = spring({frame: frame - 52, fps, config: {damping: 16, stiffness: 90}});
  const tagProgress = spring({frame: frame - 82, fps, config: {damping: 13, stiffness: 100}});
  const glow = interpolate(Math.sin(frame / 18), [-1, 1], [0.28, 0.7]);
  const titleY = interpolate(titleProgress, [0, 1], [90, 0]);
  const fadeOut = interpolate(frame, [270, 299], [1, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: 'linear-gradient(155deg, #07111F 0%, #101D35 52%, #07111F 100%)', color: '#F4F7FB', fontFamily: 'Arial, Helvetica, sans-serif', overflow: 'hidden', opacity: fadeOut}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, rgba(65, 220, 173, ${glow * 0.2}) 0%, transparent 48%)`}} />
      <div style={{position: 'absolute', width: 760, height: 760, border: '1px solid rgba(114,242,194,0.16)', borderRadius: '50%', top: 250, left: 160, transform: `scale(${1 + Math.sin(frame / 25) * 0.025})`}} />
      <div style={{position: 'absolute', width: 560, height: 560, border: '1px solid rgba(114,242,194,0.12)', borderRadius: '50%', top: 350, left: 260}} />
      <div style={{position: 'absolute', top: 150, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', color: 'rgba(244,247,251,0.55)', fontSize: 24, letterSpacing: 5}}>
        <span>LEARN • BUILD • SHARE</span><span>01 / 01</span>
      </div>
      <div style={{position: 'absolute', top: 520, left: 80, right: 80, textAlign: 'center'}}>
        <div style={{opacity: tagProgress, transform: `translateY(${interpolate(tagProgress, [0,1], [25,0])}px)`, display: 'inline-flex', border: '1px solid rgba(114,242,194,0.5)', color: accent, borderRadius: 100, padding: '16px 28px', fontSize: 25, letterSpacing: 5, fontWeight: 700}}>
          BCA • TECH SERIES
        </div>
        <div style={{marginTop: 58, opacity: titleProgress, transform: `translateY(${titleY}px)`, fontSize: 112, lineHeight: 1.02, fontWeight: 900, letterSpacing: -5}}>
          OPEN<br/><span style={{color: accent}}>SOURCE</span><br/>TOOLS
        </div>
        <div style={{margin: '54px auto 0', width: 150, height: 7, borderRadius: 20, background: accent, transform: `scaleX(${titleProgress})`, transformOrigin: 'center'}} />
        <div style={{marginTop: 46, opacity: subtitleProgress, transform: `translateY(${interpolate(subtitleProgress,[0,1],[30,0])}px)`, color: 'rgba(244,247,251,0.78)', fontSize: 36, lineHeight: 1.45, fontWeight: 400}}>
          Powerful software.<br/>Free to explore. Open to everyone.
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 240, left: 0, right: 0, textAlign: 'center', opacity: subtitleProgress, color: 'rgba(244,247,251,0.48)', fontSize: 25, letterSpacing: 4}}>
        YOUR JOURNEY INTO OPEN SOURCE STARTS HERE
      </div>
      <div style={{position: 'absolute', bottom: 115, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 23, color: 'rgba(244,247,251,0.55)'}}>
        <span>INTRODUCTION</span><span style={{color: accent, fontWeight: 700}}>01 — 10 SEC</span>
      </div>
    </AbsoluteFill>
  );
};
