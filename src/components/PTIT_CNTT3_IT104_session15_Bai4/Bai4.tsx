import React, { Component } from 'react'

type State = {
  progress: number,
  tempProgress: number
}

export default class Bai3 extends Component<{}, State> {
  constructor(props: {}) {
    super(props)
    this.state = {
      progress: 0,
      tempProgress: 0
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ tempProgress: Number(e.target.value) })
  }

  // Khi nhấn Submit
  handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    this.setState({ progress: this.state.tempProgress })
  }

  render() {
    return (
      <div>
        <form>
          <h1>Tiến độ hoàn thành: {this.state.progress > 0 ? this.state.progress + " %" : "%"}</h1>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={this.state.tempProgress} 
            onChange={this.handleChange}
          />
          <br /><br />
          <button onClick={this.handleClick}>Submit</button>
        </form>
      </div>
    )
  }
}