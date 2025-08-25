import React, { Component } from 'react'

type State = {
  color: string,
  tempColor: string
}

export default class Bai2 extends Component<{}, State> {
  constructor(props: {}) {
    super(props)
    this.state = {
      color: "",
      tempColor: ""
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ tempColor: e.target.value })
  }

  handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    this.setState({ color: this.state.tempColor })
  }

  render() {
    return (
      <div>
        <form>
          <h1>Color:</h1>
          <label>Màu sắc</label> <br />
          <input 
            type="color" 
            value={this.state.tempColor} 
            onChange={this.handleChange} 
          /><br /><br />
          <button onClick={this.handleClick}>Submit</button>
        </form>
        {this.state.color && (
          <div style={{ marginTop: "20px" }}>
            <h3>Mã màu đã chọn: {this.state.color}</h3>
            <div 
              style={{ 
                width: "100px", 
                height: "100px", 
                backgroundColor: this.state.color, 
                border: "1px solid #000" 
              }} 
            />
          </div>
        )}
      </div>
    )
  }
}