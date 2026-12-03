// src/pages/PsiTest/PsiTest.tsx
import { useState } from 'react';
import { questions, keys, sphereNames } from './data';
import './PsiTest.scss'; // Подключаем стили

type AnswerValue = '+' | '-' | '0';

export default function PsiTest() {
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [showResults, setShowResults] = useState(false);

  // Обработка выбора ответа
  const handleAnswer = (questionId: number, value: AnswerValue) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Подсчет результатов
  const calculateResults = () => {
    const results: Record<number, number> = {};

    // Инициализация
    for (let i = 1; i <= 24; i++) {
      results[i] = 0;
    }

    // Считаем баллы
    Object.entries(answers).forEach(([qIdStr, answer]) => {
      const qId = parseInt(qIdStr);
      
      for (let sphereId = 1; sphereId <= 24; sphereId++) {
        if (keys[sphereId].includes(qId)) {
           if (answer === '+') results[sphereId] += 1;
           if (answer === '-') results[sphereId] -= 1;
        }
      }
    });

    return results;
  };

  const results = calculateResults();
  
  // Сортируем результаты
  const sortedResults = Object.entries(results)
    .map(([id, score]) => ({ id: parseInt(id), score, name: sphereNames[parseInt(id)] }))
    .sort((a, b) => b.score - a.score);

  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
    window.scrollTo(0, 0); // Скролл наверх
  };

  // Экран результатов
  if (showResults) {
    return (
      <div className="psi-test-container results-screen">
        <h2>Результаты теста "Карта интересов"</h2>
        <p className="subtitle">Ваши топ-5 предпочтений:</p>
        
        <div className="top-list">
          {sortedResults.slice(0, 5).map((item, index) => (
            <div key={item.id} className={`result-card rank-${index + 1}`}>
              <span className="rank">{index + 1}</span>
              <span className="sphere-name">{item.name}</span>
              <span className="score">{item.score} баллов</span>
            </div>
          ))}
        </div>

        <h3>Полная таблица результатов:</h3>
        <div className="table-wrapper">
          <table className="results-table">
            <thead>
              <tr>
                <th>Сфера деятельности</th>
                <th>Баллы</th>
              </tr>
            </thead>
            <tbody>
              {sortedResults.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td style={{ fontWeight: 'bold', color: item.score > 3 ? '#4caf50' : '#333' }}>
                    {item.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="btn-reset" onClick={handleReset}>Пройти заново</button>
      </div>
    );
  }

  // Экран с вопросами
  return (
    <div className="psi-test-container">
      <h2>Карта интересов</h2>
      <div className="instruction">
        <p><strong>Инструкция:</strong> Оцените, насколько вам нравится каждый пункт.</p>
        <p>Нажмите <strong>+</strong>, если нравится, <strong>-</strong>, если не нравится, или <strong>0</strong>, если сомневаетесь.</p>
      </div>

      <div className="questions-list">
        {questions.map((q) => (
          <div key={q.id} className={`question-item ${answers[q.id] ? 'answered' : ''}`}>
            <span className="q-text">{q.id}. {q.text}</span>
            <div className="controls">
              <button 
                className={`btn-ans plus ${answers[q.id] === '+' ? 'active' : ''}`}
                onClick={() => handleAnswer(q.id, '+')}
              >
                +
              </button>
              <button 
                className={`btn-ans minus ${answers[q.id] === '-' ? 'active' : ''}`}
                onClick={() => handleAnswer(q.id, '-')}
              >
                -
              </button>
              <button 
                className={`btn-ans zero ${answers[q.id] === '0' ? 'active' : ''}`}
                onClick={() => handleAnswer(q.id, '0')}
              >
                0
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="footer-action">
        <button className="btn-finish" onClick={() => setShowResults(true)}>
          Показать результаты
        </button>
      </div>
    </div>
  );
}