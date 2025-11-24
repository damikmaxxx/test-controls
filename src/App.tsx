import React, { useState } from "react";
import { TextInputViewModel } from "./viewModels/TextInputViewModel";
import { ControlWithButtons } from "./components/ControlWithButtons";
import { observer } from "mobx-react-lite";
import { AutocompleteViewModel } from "./viewModels/AutocompleteViewModel";
import { AutocompleteControl } from "./components/AutocompleteControl";

const App = observer(() => {
  const [vm1] = useState(() => new TextInputViewModel());
  const [vm2] = useState(() => new TextInputViewModel());
  
  const [autoVm3] = useState(() => new AutocompleteViewModel(3));
  const [autoVm10] = useState(() => new AutocompleteViewModel(10));

  return (<>
    <div style={{ padding: "50px" }}>
      <h2>Задание 1: Контрол с кнопками</h2>
      <h3>Кейс 1</h3>
      <ControlWithButtons
        viewModel={vm1}
        rightButtons={[
          {
            text: "Clear",
            onClick: (vm) => vm.setValue("")
          },
          {
            text: "Set Hello",
            onClick: (vm) => vm.setValue("Hello world!")
          }
        ]}
      />
      <h3>Кейс 2</h3>
      <ControlWithButtons
        viewModel={vm2}
        leftButtons={[
          {
            text: "Check Number",
            onClick: (vm) => {
              const num = Number(vm.value);
              if (!isNaN(num) && vm.value.trim() !== "") {
                alert(`Это число: ${num}`);
              } else {
                alert("Это не число!");
              }
            }
          }
        ]}
        rightButtons={[
          {
            text: "Alert Text",
            onClick: (vm) => alert(vm.value)
          }
        ]}
      />
    </div>
      <div style={{ padding: "50px" }}>
      <h2>Задание 2: Автокомплит</h2>
      
      <div style={{ display: 'flex', gap: '50px' }}>
        <div>
          <h3>Max 3 suggestions</h3>
          <AutocompleteControl viewModel={autoVm3} />
        </div>

        <div>
          <h3>Max 10 suggestions</h3>
          <AutocompleteControl viewModel={autoVm10} />
        </div>
      </div>
    </div>
  </>
  );
});

export default App;