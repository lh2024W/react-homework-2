import React, { Component } from "react";

class ColorChanger extends Component {
  constructor(props) {
    super(props);

    // state — текущее состояние компонента
    this.state = { 
      backgroundColor: "white" //хранит текущий цвет фона
    };
  }

  // метод изменения цвета
  changeColor = (color) => {
    this.setState({  //изменяет состояние → React перерисовывает компонент
      backgroundColor: color
    });
  };

//this.props.title и this.props.colors  - данные приходят из родительского компонента

  render() {
    return (
      <div
        style={{
          backgroundColor: this.state.backgroundColor, 
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center"
        }}
      >
        <h2>{this.props.title}</h2>

        <div>
          {this.props.colors.map((color) => (
            <button
              key={color}
              onClick={() => this.changeColor(color)}
              style={{
                margin: "5px",
                padding: "10px",
                cursor: "pointer"
              }}
            >
              {color}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

export default ColorChanger;
