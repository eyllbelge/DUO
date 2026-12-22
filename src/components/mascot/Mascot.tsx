import { memo, useId, type ReactElement } from 'react';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import { getMascot, type MascotKind } from '@/constants/mascots';

// DUO'nun 3D "kil" karakterleri. Hacim hissi, renk geçişleri (gradyan) ve
// parlama/gölge katmanlarıyla verilir. Her karakterin kendi varsayılan ruh hâli vardır;
// mood="happy" verilince hepsi gülümser (ör. hedef tamamlanınca).

export type Mood = 'normal' | 'happy';
type Face = 'normal' | 'happy' | 'mad' | 'sad' | 'sleepy';

const DEFAULT_FACE: Record<MascotKind, Face> = {
  gunes: 'happy',
  alev: 'mad',
  bulut: 'sad',
  nane: 'normal',
  lila: 'sleepy',
  mavi: 'normal',
};

type Ids = Record<string, string>;
const url = (id: string) => `url(#${id})`;

// Parlak göz: koyu elips + küçük beyaz parıltı
function Eye({ x, y, s, ids }: { x: number; y: number; s: number; ids: Ids }) {
  return (
    <G>
      <Ellipse cx={x} cy={y} rx={6.5 * s} ry={9 * s} fill={url(ids.eye)} />
      <Circle cx={x - 2} cy={y - 3.5} r={2.6 * s} fill="#fff" />
    </G>
  );
}

// Yüz: gözler, kırmızı burun, yanaklar ve ağız. y: gözlerin yüksekliği
function FaceParts({ y, face, ids }: { y: number; face: Face; ids: Ids }) {
  const ink = '#2A1A10';
  let eyes: ReactElement;
  if (face === 'happy') {
    eyes = <Path d={`M41 ${y} q7 -8 14 0 M65 ${y} q7 -8 14 0`} stroke={ink} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  } else if (face === 'sleepy') {
    eyes = <Path d={`M42 ${y} q7 5 14 0 M64 ${y} q7 5 14 0`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />;
  } else if (face === 'mad') {
    eyes = (
      <G>
        <Path d={`M38 ${y - 12} l16 6 M82 ${y - 12} l-16 6`} stroke={ink} strokeWidth={4.5} strokeLinecap="round" />
        <Eye x={48} y={y} s={0.75} ids={ids} />
        <Eye x={72} y={y} s={0.75} ids={ids} />
      </G>
    );
  } else {
    // normal ve üzgün: beyaz göz + bebek + kaş
    eyes = (
      <G>
        <Ellipse cx={48} cy={y} rx={7} ry={8} fill="#fff" />
        <Ellipse cx={72} cy={y} rx={7} ry={8} fill="#fff" />
        <Circle cx={49} cy={y + 2} r={4} fill={url(ids.eye)} />
        <Circle cx={73} cy={y + 2} r={4} fill={url(ids.eye)} />
        <Path
          d={face === 'sad' ? `M40 ${y - 6} q8 -6 16 -1 M64 ${y - 7} q8 -5 16 1` : `M40 ${y - 5} q8 -3 16 1 M64 ${y - 4} q8 -4 16 -1`}
          stroke={ink}
          strokeWidth={3.5}
          fill="none"
          strokeLinecap="round"
        />
      </G>
    );
  }

  const mouths: Record<Face, string> = {
    happy: `M52 ${y + 17} q8 8 16 0`,
    mad: `M52 ${y + 20} q8 -6 16 0`,
    sad: `M53 ${y + 20} q7 -5 14 0`,
    sleepy: `M55 ${y + 18} h10`,
    normal: `M55 ${y + 18} h10`,
  };

  return (
    <G>
      {eyes}
      <Circle cx={60} cy={y + 10} r={3.6} fill="#FF4B3A" />
      <Circle cx={59} cy={y + 9} r={1.2} fill="#fff" opacity={0.7} />
      <Path d={mouths[face]} stroke={ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Ellipse cx={38} cy={y + 12} rx={7} ry={4.5} fill={url(ids.cheek)} />
      <Ellipse cx={82} cy={y + 12} rx={7} ry={4.5} fill={url(ids.cheek)} />
    </G>
  );
}

// Karakterlerin gövdeleri. Her biri kendi gradyanını ve yüz yüksekliğini kullanır.
function Body({ kind, face, ids }: { kind: MascotKind; face: Face; ids: Ids }) {
  const spec = (cx: number, cy: number, rx: number, ry: number, rot: number) => (
    <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={url(ids.spec)} transform={`rotate(${rot} ${cx} ${cy})`} />
  );
  const drop = (d: string) => <Path d={d} fill={url(ids.tear)} />;

  switch (kind) {
    case 'alev':
      return (
        <G>
          <Path d="M60 4 C70 24 96 36 96 72 C96 98 80 112 60 112 C40 112 24 98 24 72 C24 52 36 44 40 26 C46 38 52 38 60 4Z" fill={url(ids.flame)} />
          <Path d="M60 40 C68 56 84 64 84 84 C84 100 74 108 60 108 C46 108 36 100 36 84 C36 70 48 62 60 40Z" fill={url(ids.flameIn)} />
          {spec(42, 56, 7, 14, 20)}
          <FaceParts y={82} face={face} ids={ids} />
        </G>
      );
    case 'bulut':
      return (
        <G>
          <Path d="M28 80 C14 80 10 62 24 56 C22 38 42 30 52 40 C58 24 82 24 86 42 C102 40 110 56 100 66 C108 78 98 90 86 86 L34 88 C30 88 28 84 28 80Z" fill={url(ids.cloud)} />
          {spec(46, 44, 14, 7, -15)}
          <FaceParts y={62} face={face} ids={ids} />
          {face === 'sad' ? drop('M36 96 q-3 7 0 10 q3 -3 0 -10z M58 100 q-3 7 0 10 q3 -3 0 -10z M82 96 q-3 7 0 10 q3 -3 0 -10z') : null}
        </G>
      );
    case 'gunes':
      return (
        <G>
          <Path d="M34 22 q-12 -16 2 -18 q12 4 2 14 q12 -18 22 -6 q2 10 -8 8 q16 -14 24 -2 q0 10 -10 8 q14 -10 18 2" stroke={url(ids.tube)} strokeWidth={7} fill="none" strokeLinecap="round" />
          <Rect x={16} y={24} width={88} height={86} rx={26} fill={url(ids.sun)} transform="rotate(-6 60 67)" />
          {spec(38, 40, 14, 8, -20)}
          <FaceParts y={62} face={face} ids={ids} />
        </G>
      );
    case 'nane':
      return (
        <G>
          <Path d="M18 66 C14 34 38 18 62 20 C90 22 106 42 102 70 C100 96 84 110 60 110 C34 110 20 94 18 66Z" fill={url(ids.mint)} />
          {spec(40, 38, 14, 8, -25)}
          <FaceParts y={62} face={face} ids={ids} />
        </G>
      );
    case 'lila':
      return (
        <G>
          <Path d="M22 110 L22 50 C22 28 40 16 60 16 C80 16 98 28 98 50 L98 110 L86 100 L74 110 L60 100 L46 110 L34 100Z" fill={url(ids.lav)} />
          {spec(42, 34, 13, 8, -20)}
          <FaceParts y={56} face={face} ids={ids} />
          {face === 'sleepy' ? drop('M96 34 q-5 8 0 12 q5 -4 0 -12z') : null}
        </G>
      );
    default:
      // mavi
      return (
        <G>
          <Path d="M30 30 q-8 -14 6 -16 q10 4 0 12 q10 -16 20 -4 q0 10 -10 6 q14 -14 22 -2 q0 10 -10 6 q16 -10 18 4" stroke={url(ids.tubeB)} strokeWidth={6} fill="none" strokeLinecap="round" />
          <Ellipse cx={60} cy={68} rx={44} ry={42} fill={url(ids.blue)} />
          {spec(42, 44, 14, 8, -25)}
          <FaceParts y={66} face={face} ids={ids} />
        </G>
      );
  }
}

// Gradyan tanımları. Kimlikler her çizimde benzersiz olmalı (aynı ekranda birden fazla karakter olabilir).
function Gradients({ ids }: { ids: Ids }) {
  const radial = (id: string, stops: [number, string, number?][], cx = '35%', cy = '28%', r = '85%') => (
    <RadialGradient id={id} cx={cx} cy={cy} r={r}>
      {stops.map(([offset, color, opacity = 1]) => (
        <Stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
      ))}
    </RadialGradient>
  );
  return (
    <Defs>
      {radial(ids.shadow, [[0, '#3A2A5A', 0.28], [1, '#3A2A5A', 0]], '50%', '50%', '50%')}
      {radial(ids.spec, [[0, '#FFFFFF', 0.95], [0.5, '#FFFFFF', 0.35], [1, '#FFFFFF', 0]], '50%', '50%', '50%')}
      {radial(ids.cheek, [[0, '#FF5A7A', 0.7], [1, '#FF5A7A', 0]], '50%', '50%', '50%')}
      {radial(ids.eye, [[0, '#4A3428'], [1, '#1C120C']], '40%', '35%', '70%')}
      {radial(ids.flame, [[0, '#FFE066'], [0.5, '#FF9A2E'], [1, '#E8401C']], '45%', '70%', '75%')}
      {radial(ids.flameIn, [[0, '#FFFBE0'], [0.6, '#FFE14D'], [1, '#FFB52E']], '45%', '40%', '70%')}
      {radial(ids.cloud, [[0, '#F2F6FF'], [0.55, '#B9C9EA'], [1, '#7D8FBF']], '40%', '30%', '80%')}
      {radial(ids.mint, [[0, '#E6FFF4'], [0.5, '#7FE0B8'], [1, '#2FAE82']])}
      {radial(ids.lav, [[0, '#F6EEFF'], [0.5, '#C3A6FF'], [1, '#8A5FE0']])}
      {radial(ids.sun, [[0, '#FFF6C4'], [0.5, '#FFD84A'], [1, '#F0A313']])}
      {radial(ids.blue, [[0, '#D6ECFF'], [0.45, '#6FB3FF'], [1, '#2C6FE0']], '35%', '28%', '78%')}
      <LinearGradient id={ids.tear} x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#BFE6FF" />
        <Stop offset="1" stopColor="#3AA0FF" />
      </LinearGradient>
      <LinearGradient id={ids.tube} x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#FF9B7A" />
        <Stop offset="1" stopColor="#E2452A" />
      </LinearGradient>
      <LinearGradient id={ids.tubeB} x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#9FC4FF" />
        <Stop offset="1" stopColor="#3F6FE0" />
      </LinearGradient>
    </Defs>
  );
}

const GRADIENT_NAMES = ['shadow', 'spec', 'cheek', 'eye', 'flame', 'flameIn', 'cloud', 'mint', 'lav', 'sun', 'blue', 'tear', 'tube', 'tubeB'];

type Props = {
  mascotKey: string | undefined;
  size?: number;
  mood?: Mood;
  shadow?: boolean; // altındaki yumuşak gölge
};

function Mascot({ mascotKey, size = 64, mood = 'normal', shadow = true }: Props) {
  const kind = getMascot(mascotKey).kind;
  // Web'de ":" karakteri gradyan bağlantısını bozduğu için kimlik temizlenir
  const prefix = `m${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const ids: Ids = Object.fromEntries(GRADIENT_NAMES.map((name) => [name, `${prefix}${name}`]));
  const face: Face = mood === 'happy' ? 'happy' : DEFAULT_FACE[kind];

  return (
    <Svg width={size} height={size} viewBox="0 -12 120 136">
      <Gradients ids={ids} />
      {shadow ? <Ellipse cx={60} cy={116} rx={40} ry={7} fill={url(ids.shadow)} /> : null}
      <Body kind={kind} face={face} ids={ids} />
    </Svg>
  );
}

export default memo(Mascot);
