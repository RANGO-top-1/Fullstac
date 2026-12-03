import { getEncode, getDefcode } from '@/api/controllers/coder-controller';
import React, { useMemo, useState } from 'react';
import Plot from 'react-plotly.js';

// ============================================================
// Параметры модуляции
// ============================================================
const FS = 8000;         // частота дискретизации, Гц (выше — плавнее)
const FC = 500;          // несущая, Гц (много периодов на бит)
const BIT_RATE = 20;     // бит/с
const AM_DEPTH = 0.8;
const FM_DEVIATION = 150; // девиация частоты для FM
const PM_PHASE = Math.PI; // сдвиг фазы для PM (180°)

// Сколько секунд показывать на графике (приближение)
const VIEW_SECONDS = 2.4;

// ============================================================
// Утилиты
// ============================================================
function bitsFromString(bits: string): number[] {
  return bits.split('').map((b) => (b === '1' ? 1 : 0));
}

function buildSignals(bitsStr: string) {
  const bits = bitsFromString(bitsStr);
  const bitDuration = 1 / BIT_RATE;
  const totalDuration = bits.length * bitDuration;
  const N = Math.floor(FS * totalDuration);

  const t = Array.from({ length: N }, (_, i) => i / FS);

  // NRZ: 0 -> -1, 1 -> +1
  const nrz = t.map((ti) => {
    const idx = Math.min(Math.floor(ti / bitDuration), bits.length - 1);
    return bits[idx] === 1 ? 1 : -1;
  });

  // AM
  const am = t.map(
    (ti, i) => (1 + AM_DEPTH * nrz[i]) * Math.cos(2 * Math.PI * FC * ti)
  );
  const amEnvUpper = t.map((_, i) => 1 + AM_DEPTH * nrz[i]);
  const amEnvLower = t.map((_, i) => -(1 + AM_DEPTH * nrz[i]));

  // FM
  const fm: number[] = [];
  let phaseFM = 0;
  for (let i = 0; i < N; i++) {
    const instFreq = FC + FM_DEVIATION * nrz[i];
    phaseFM += (2 * Math.PI * instFreq) / FS;
    fm.push(Math.cos(phaseFM));
  }

  // PM
  const pm = t.map(
    (ti, i) => Math.cos(2 * Math.PI * FC * ti + (PM_PHASE / 2) * nrz[i])
  );

  return { t, nrz, am, amEnvUpper, amEnvLower, fm, pm, bitDuration };
}

// ============================================================
// Общий компонент графика с аккуратной вёрсткой
// ============================================================
type ChartProps = {
  title: string;
  subtitle?: string;
  t: number[];
  y: number[];
  color: string;
  yRange?: [number, number];
  extraTraces?: any[];
};

const SignalChart: React.FC<ChartProps> = ({
  title,
  subtitle,
  t,
  y,
  color,
  yRange,
  extraTraces = [],
}) => (
  <div style={{ width: '100%', marginBottom: '32px' }}>
    <Plot
      data={[
        {
          x: t,
          y,
          type: 'scatter',
          mode: 'lines',
          name: title,
          line: { color, width: 1.3 },
        },
        ...extraTraces,
      ]}
      layout={{
        title: {
          text: subtitle ? `${title}<br><sub>${subtitle}</sub>` : title,
          x: 0.02,
          xanchor: 'left',
          font: { size: 15 },
        },
        xaxis: {
          title: 'Время, с',
          range: [0, VIEW_SECONDS], // ← приближение
          gridcolor: '#eee',
        },
        yaxis: {
          title: 'Амплитуда',
          range: yRange,
          gridcolor: '#eee',
        },
        width: undefined,   // ← растягивается по контейнеру
        height: 320,
        margin: { l: 60, r: 20, t: 70, b: 50 },
        hovermode: 'x unified',
        legend: { orientation: 'h', y: -0.25, x: 0 },
        plot_bgcolor: '#fff',
        paper_bgcolor: '#fff',
      }}
      config={{ responsive: true, displaylogo: false }}
      style={{ width: '100%' }}
    />
  </div>
);

// ============================================================
// Страница
// ============================================================
const MainPage = () => {
  const [text, setText] = useState('');
  const [resu, setRes] = useState('');
  const [resultat, setResultat] = useState('');
  const [resultat1, setResultat1] = useState('');

  const encode = (text: string) => {
    getEncode({ text: String(text) })
      .then((r) => setResultat(r.data))
      .catch((e) => console.log(e));
  };

  const defcode = (resu: string) => {
    getDefcode({ resu: String(resu) })
      .then((r) => setResultat1(r.data))
      .catch((e) => console.log(e));
  };

  const signals = useMemo(() => {
    if (!resultat) return null;
    return buildSignals(resultat);
  }, [resultat]);

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      {/* ---- Форма ---- */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ marginBottom: 8 }}>
          <input
            type="text"
            placeholder="Введите текст (например, привет)"
            onChange={(e) => setText(e.target.value)}
            style={{ padding: 6, width: 300 }}
          />
          <button onClick={() => encode(text)} style={{ marginLeft: 8, padding: 6 }}>
            Шифровать
          </button>
        </div>
        <p><strong>Результат:</strong> {resultat}</p>

        <div style={{ marginBottom: 8 }}>
          <input
            type="text"
            placeholder="Введите битовую строку для дешифровки"
            onChange={(e) => setRes(e.target.value)}
            style={{ padding: 6, width: 300 }}
          />
          <button onClick={() => defcode(resu)} style={{ marginLeft: 8, padding: 6 }}>
            Расшифровать
          </button>
        </div>
        <p><strong>Результат:</strong> {resultat1}</p>
      </div>

      {/* ---- Графики ---- */}
      {signals && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ margin: '8px 0' }}>Модуляции битового потока</h2>
          <p style={{ color: '#666', marginTop: 0 }}>
            Показаны первые {VIEW_SECONDS} с (≈{Math.round(VIEW_SECONDS * BIT_RATE)} бит).
            Fc = {FC} Гц, скорость = {BIT_RATE} бит/с.
          </p>

          <SignalChart
            title="1. Цифровой сигнал (NRZ)"
            subtitle="0 → −1, 1 → +1 — исходные биты"
            t={signals.t}
            y={signals.nrz}
            color="#444"
            yRange={[-1.4, 1.4]}
          />

          <SignalChart
            title="2. AM — амплитудная модуляция"
            subtitle={`Fc = ${FC} Гц, глубина = ${AM_DEPTH}`}
            t={signals.t}
            y={signals.am}
            color="#1f77b4"
            yRange={[-(1 + AM_DEPTH) - 0.2, (1 + AM_DEPTH) + 0.2]}
            extraTraces={[
              {
                x: signals.t, y: signals.amEnvUpper,
                type: 'scatter', mode: 'lines', name: 'Верхняя огибающая',
                line: { color: 'red', width: 1.5, dash: 'dash' },
              },
              {
                x: signals.t, y: signals.amEnvLower,
                type: 'scatter', mode: 'lines', name: 'Нижняя огибающая',
                line: { color: 'red', width: 1.5, dash: 'dash' },
              },
            ]}
          />

          <SignalChart
            title="3. FM — частотная модуляция"
            subtitle={`Fc = ${FC} Гц, девиация = ±${FM_DEVIATION} Гц`}
            t={signals.t}
            y={signals.fm}
            color="#2ca02c"
            yRange={[-1.3, 1.3]}
          />

          <SignalChart
            title="4. PM — фазовая манипуляция (ФМ)"
            subtitle={`Fc = ${FC} Гц, сдвиг фазы = 180°`}
            t={signals.t}
            y={signals.pm}
            color="#d62728"
            yRange={[-1.3, 1.3]}
          />
        </div>
      )}
    </div>
  );
};

export default MainPage;