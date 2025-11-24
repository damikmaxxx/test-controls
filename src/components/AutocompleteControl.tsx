import React from "react";
import { observer } from "mobx-react-lite";
import { AutocompleteViewModel } from "../viewModels/AutocompleteViewModel";

interface IProps {
  viewModel: AutocompleteViewModel;
}

export const AutocompleteControl = observer(({ viewModel }: IProps) => {
  return (
    <div className="autocomplete-wrapper" style={{ position: "relative", width: "350px" }}>
      
      <input
        type="text"
        value={viewModel.value}
        onChange={(e) => viewModel.setValue(e.target.value)}
        placeholder="Введите страну..."
        style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
      />

      {viewModel.isLoading && (
        <div style={{ position: "absolute", right: "10px", top: "10px", fontSize: "12px", color: "#999" }}>
          Loading...
        </div>
      )}

      {viewModel.suggestions.length > 0 && (
        <ul style={{
          position: "absolute",
          top: "100%",
          left: 0,
          width: "100%",
          background: "white",
          border: "1px solid #ccc",
          borderRadius: "0 0 4px 4px",
          margin: 0,
          padding: 0,
          listStyle: "none",
          zIndex: 100,
          maxHeight: "300px",
          overflowY: "auto",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}>
          {viewModel.suggestions.map((country, index) => (
            <li
              key={`${country.name}-${index}`}
              onClick={() => viewModel.selectSuggestion(country)}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px",
                cursor: "pointer",
                borderBottom: "1px solid #f0f0f0"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f9f9f9")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
            >
              <img 
                src={country.flag} 
                alt={country.name} 
                style={{ 
                  width: "30px", 
                  height: "auto", 
                  marginRight: "15px",
                  border: "1px solid #eee" 
                }} 
              />
              
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontWeight: "bold" }}>{country.name}</span>
                <span style={{ fontSize: "12px", color: "#666" }}>{country.fullName}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});