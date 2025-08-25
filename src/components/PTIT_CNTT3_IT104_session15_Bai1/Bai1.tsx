import { Component } from 'react'
type State = {
    user: {email: string}
}

export default class Bai1 extends Component<{}, State> {
    constructor(props:{}){
        super(props);
        this.state = {
           user: {email: ""}
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({user: {email: e.target.value}})
    }

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Giá trị người dùng nhập là", this.state.user);
    }
  render() {
    return (
      <div>
        <h1>Form</h1>
        <form onSubmit={this.handleSubmit}>
            <input type="email" onChange={(this.handleChange)}></input>
            <button type="submit">Submit</button>  
        </form>
      </div>
    )
  }
}
