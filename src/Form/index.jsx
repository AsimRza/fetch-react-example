import React from "react";
import "./main.css";

function reducer(state, action) {
  //action = {nov,deyer}
  if (action.nov === "set_name") {
    return {
      ...state,
      name: action.deyer,
    };
  }
  if (action.nov === "set_group") {
    return {
      ...state,
      group: action.deyer,
    };
  }
}

export const Form = ({ setStudents }) => {
  const [studentState, changeStudentState] = React.useReducer(reducer, {
    name: "",
    group: "A",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudents((prev) => [
      ...prev,
      { name: studentState.name, group: studentState.group },
    ]);
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Form</h2>
      <div className="form-container">
        <div>
          <input
            type="text"
            value={studentState.name}
            onChange={(e) =>
              changeStudentState({ nov: "set_name", deyer: e.target.value })
            }
          />

          <div>
            <div>
              <label>Group A</label>
              <input
                checked={studentState.group === "A"}
                type="radio"
                value="A"
                name="group"
                onChange={(e) =>
                  changeStudentState({
                    nov: "set_group",
                    deyer: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label>Group B</label>
              <input
                checked={studentState.group === "B"}
                type="radio"
                value="B"
                name="group"
                onChange={(e) =>
                  changeStudentState({
                    nov: "set_group",
                    deyer: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>
        <button type="submit"> Add user </button>
      </div>
    </form>
  );
};
