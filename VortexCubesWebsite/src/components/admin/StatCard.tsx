import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  positive?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  positive = true,
}) => {
  return (
    <div
      style={{
        background:
          'linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.025))',
        border:
          '1px solid rgba(255,255,255,0.09)',
        borderRadius: '18px',
        padding: '22px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background:
            'rgba(59,130,246,0.08)',
          right: '-40px',
          top: '-40px',
          filter: 'blur(15px)',
        }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div>
          <div
            style={{
              color:
                'rgba(255,255,255,0.45)',
              fontSize: '12px',
              marginBottom: '12px',
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.5px',
            }}
          >
            {value}
          </div>

          <div
            style={{
              marginTop: '9px',
              fontSize: '11px',
              color: positive
                ? '#4ade80'
                : '#fb923c',
            }}
          >
            {change}
          </div>
        </div>

        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background:
              'rgba(59,130,246,0.10)',
            border:
              '1px solid rgba(59,130,246,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#60a5fa',
            fontSize: '18px',
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;