// src/components/CyberpunkButton.jsx
import { useState } from 'react'

const CyberpunkButton = ({ text, onClick, type = 'button' }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isActive, setIsActive] = useState(false)

  // 赛博朋克配色
  const colors = {
    cyanNeon: '#00fff9',
    pinkNeon: '#ff00c1',
    darkBg: '#050a14',
    darkerBg: '#02050a'
  }

  // 基础样式
  const baseStyle = {
    position: 'relative',
    padding: '10px 30px', // 稍微调小一点，适合放在表单里
    fontSize: '16px',
    fontFamily: '"Courier New", Courier, monospace',
    fontWeight: 'bold',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: colors.cyanNeon,
    background: colors.darkBg,
    border: 'none',
    cursor: 'pointer',
    outline: 'none',
    clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)',
    boxShadow: `inset 0 0 0 2px ${colors.cyanNeon}, inset 0 0 10px ${colors.cyanNeon}aa, 0 0 5px ${colors.cyanNeon}aa`,
    textShadow: `0 0 8px ${colors.cyanNeon}aa`,
    transition: 'all 0.2s ease-in-out',
    userSelect: 'none',
    marginTop: '10px' // 加一点间距
  }

  const hoverStyle = {
    background: '#0a1525',
    color: colors.pinkNeon,
    letterSpacing: '4px',
    boxShadow: `inset 0 0 0 3px ${colors.cyanNeon}, inset 0 0 20px ${colors.pinkNeon}, 0 0 15px ${colors.cyanNeon}, 0 0 30px ${colors.pinkNeon}aa`,
    textShadow: `0 0 10px ${colors.pinkNeon}, 0 0 20px ${colors.pinkNeon}`,
  }

  const activeStyle = {
    background: colors.darkerBg,
    transform: 'scale(0.98)',
    boxShadow: `inset 0 0 0 1px ${colors.pinkNeon}, 0 0 2px ${colors.pinkNeon}`,
    transition: 'all 0.05s ease-in-out',
  }

  const finalStyle = {
    ...baseStyle,
    ...(isHovered ? hoverStyle : {}),
    ...(isActive ? activeStyle : {})
  }

  return (
    <button
      type={type} // 支持 submit 类型
      style={finalStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsActive(false) }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default CyberpunkButton