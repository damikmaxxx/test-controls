import React from "react";
import { observer } from "mobx-react-lite";
import { TextInputViewModel } from "../viewModels/TextInputViewModel";

interface IButtonConfig {
  text: string;
  onClick: (vm: TextInputViewModel) => void; 
}

interface IProps {
  viewModel: TextInputViewModel; 
  leftButtons?: IButtonConfig[];
  rightButtons?: IButtonConfig[];
}

export const ControlWithButtons = observer(({ 
  viewModel, 
  leftButtons = [], 
  rightButtons = [] 
}: IProps) => {
  
  const buttonStyle: React.CSSProperties = {
    padding: "10px 15px", 
    background: "white",
    border: "1px solid #ccc",
    borderRadius: "4px", 
    cursor: "pointer",
    fontSize: "14px",
    color: "#333",
    transition: "background 0.2s"
  };

  const onEnter = (e: React.MouseEvent<HTMLButtonElement>) => e.currentTarget.style.background = "#f9f9f9";
  const onLeave = (e: React.MouseEvent<HTMLButtonElement>) => e.currentTarget.style.background = "white";

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>

      {leftButtons.map((btn, index) => (
        <button 
          key={`l-${index}`} 
          onClick={() => btn.onClick(viewModel)}
          style={buttonStyle}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          {btn.text}
        </button>
      ))}

      <input
        type="text"
        value={viewModel.value}
        onChange={(e) => viewModel.setValue(e.target.value)}
        style={{
          padding: "10px",
          boxSizing: "border-box",
          border: "1px solid #ccc",
          borderRadius: "4px",
          outline: "none",
          minWidth: "250px"
        }}
      />

      {rightButtons.map((btn, index) => (
        <button 
          key={`r-${index}`} 
          onClick={() => btn.onClick(viewModel)}
          style={buttonStyle}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          {btn.text}
        </button>
      ))}
    </div>
  );
});