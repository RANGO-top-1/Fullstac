// src/components/Checked/CustomSwitch.tsx
import React, { useState, useEffect } from 'react';

// Типы для расположения текста
type LabelPlacement = 'top' | 'bottom' | 'left' | 'right';

interface CustomSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  activeColor?: string;
  label?: string;               // <-- Текст лейбла
  labelPlacement?: LabelPlacement; // <-- Положение лейбла
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  activeColor = '#3b82f6',
  label,
  labelPlacement = 'right', // По умолчанию текст справа
}) => {
  const [isChecked, setIsChecked] = useState(
    checked !== undefined ? checked : defaultChecked
  );

  useEffect(() => {
    if (checked !== undefined) {
      setIsChecked(checked);
    }
  }, [checked]);

  const handleToggle = () => {
    if (disabled) return;
    const newState = !isChecked;
    setIsChecked(newState);
    if (onChange) onChange(newState);
  };

  // Стили для переключателя (как были)
  const trackStyle: React.CSSProperties = {
    position: 'relative',
    width: '44px',
    height: '24px',
    borderRadius: '999px',
    backgroundColor: disabled
      ? isChecked ? `${activeColor}80` : 'rgba(75, 85, 99, 0.5)'
      : isChecked ? activeColor : '#4b5563',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background-color 0.2s ease',
    pointerEvents: disabled ? 'none' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px',
    boxSizing: 'border-box',
    flexShrink: 0, // Чтобы переключатель не сжимался
  };

  const thumbStyle: React.CSSProperties = {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: disabled ? '#e5e7eb' : 'white',
    transform: isChecked ? 'translateX(20px)' : 'translateX(0)',
    transition: 'transform 0.2s ease',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  };

  // --- ЛОГИКА РАСПОЛОЖЕНИЯ ТЕКСТА ---
  
  // Направление flex-контейнера
  let flexDirection: React.CSSProperties['flexDirection'] = 'row';
  if (labelPlacement === 'top') flexDirection = 'column-reverse';
  if (labelPlacement === 'bottom') flexDirection = 'column';
  if (labelPlacement === 'left') flexDirection = 'row-reverse';

  // Выравнивание по поперечной оси
  let alignItems: React.CSSProperties['alignItems'] = 'center';
  if (labelPlacement === 'top' || labelPlacement === 'bottom') {
    alignItems = 'center'; // По центру
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection,
        alignItems,
        gap: '8px', // Отступ между текстом и кнопкой
        cursor: disabled ? 'not-allowed' : 'pointer',
        userSelect: 'none', // Чтобы текст не выделялся при клике
      }}
      onClick={handleToggle} // Клик по всей области (текст + кнопка) тоже переключает
    >
      {/* Сам переключатель */}
      <div role="switch" aria-checked={isChecked} style={trackStyle}>
        <div style={thumbStyle} />
      </div>

      {label && (
        <span
          style={{
            fontSize: '14px',
            // 1. Делаем шрифт жирнее (600 - полужирный, 700 - жирный)
            fontWeight: 600, 
            
            // 2. Делаем текст темнее. 
            // Если у вас светлая тема, используйте '#111827' (почти черный)
            // Если темная тема, используйте '#e5e7eb' (светло-серый) или '#ffffff'
            color: disabled ? '#9ca3af' : '#111827', 
            
            // 3. Небольшое расстояние между буквами (делает текст аккуратнее)
            letterSpacing: '0.02em', 
            
            transition: 'color 0.2s ease',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};