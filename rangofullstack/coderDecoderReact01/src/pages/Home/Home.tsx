import React, { useMemo } from 'react';
import './Home.scss';
import Plot from 'react-plotly.js';

// ----- Параметры сигналов (константы модуля) -----
const FC = 20;          // частота несущей, Гц
const FM = 2;           // частота модулирующего сигнала, Гц
const M  = 0.7;         // глубина модуляции, 0..1
const FS = 2000;        // частота дискретизации, Гц
const DURATION = 1;     // длительность, с

// ----- Компонент графика — на верхнем уровне модуля -----
const AMChart = () => {
  const { t, carrier, modulating, amSignal, envelopeUpper, envelopeLower } = useMemo(() => {
    const N = Math.floor(FS * DURATION);
    const t = Array.from({ length: N }, (_, i) => i / FS);

    const modulating = t.map((ti) => Math.sin(2 * Math.PI * FM * ti));
    const carrier = t.map((ti) => Math.sin(2 * Math.PI * FC * ti));
    const amSignal = t.map(
      (ti, i) => (1 + M * modulating[i]) * Math.cos(2 * Math.PI * FC * ti)
    );
    const envelopeUpper = t.map((_, i) => 1 + M * modulating[i]);
    const envelopeLower = t.map((_, i) => -(1 + M * modulating[i]));

    return { t, carrier, modulating, amSignal, envelopeUpper, envelopeLower };
  }, []);

  return (
    <Plot
      data={[
        {
          x: t, y: amSignal, type: 'scatter', mode: 'lines',
          name: 'AM-сигнал',
          line: { color: '#1f77b4', width: 1.5 },
        },
        {
          x: t, y: envelopeUpper, type: 'scatter', mode: 'lines',
          name: 'Верхняя огибающая',
          line: { color: 'red', width: 2, dash: 'dash' },
        },
        {
          x: t, y: envelopeLower, type: 'scatter', mode: 'lines',
          name: 'Нижняя огибающая',
          line: { color: 'red', width: 2, dash: 'dash' },
        },
        {
          x: t, y: carrier, type: 'scatter', mode: 'lines',
          name: 'Несущая (для сравнения)',
          line: { color: 'gray', width: 1 },
          visible: 'legendonly',
        },
      ]}
      layout={{
        title: `AM-модуляция: Fc=${FC} Гц, Fm=${FM} Гц, M=${M}`,
        xaxis: { title: 'Время, с', range: [0, 0.5] },
        yaxis: { title: 'Амплитуда', range: [-1.8, 1.8] },
        width: 900,
        height: 500,
        legend: { orientation: 'h', y: -0.2 },
        hovermode: 'x unified',
      }}
      config={{ responsive: true }}
    />
  );
};

// ----- Страница Home — просто рендерит график -----
const Home = () => {
  return (
    <div className="home">
      <h1>Амплитудная модуляция (AM)</h1>
      <AMChart />
    </div>
  );
};

export default Home;