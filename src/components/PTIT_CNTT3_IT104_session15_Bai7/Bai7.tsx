import React, { Component } from "react";

type State = {
  time: Date;
};

export default class Bai7 extends Component<{}, State> {
  private timerID: React.Timer | undefined;

  constructor(props: {}) {
    super(props);
    this.state = {
      time: new Date()
    };
  }

  componentDidMount(): void {
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount(): void {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    const { time } = this.state;
    const hours = time.getHours().toString().padStart(2, "0");
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");

    return (
      <div>
        <h2>Thời gian hiện tại: {hours} : {minutes} : {seconds}</h2>
      </div>
    );
  }
}