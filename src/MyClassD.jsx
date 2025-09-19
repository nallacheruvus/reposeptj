import React from "react";


class MyCompE extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            a: '',
            b: '',
            c: '',
            d: '',
            e: '',
            f:0
        }
    }
    render() {
        return <>
            <button value="James Joyse" onClick={(e) => console.log(e.target.value)}>Click me</button>
        <br/><input type="text" onChange={(e)=>this.setState({a:e.target.value})} />
            <br />
            <p>{this.state.a}</p>
            <select onChange={(e)=>this.setState({b:e.target.value})}>
                  {
                    ['Godzilla', 'Warriors', 'Spiderman', 'Batman', 'Phantom']
                        .map(n => <option>{ n.toUpperCase()}</option>)
                }
            </select>
            <br />
            <p>{this.state.b}</p>
            <br />
            <input type="checkbox" value="Vegan" onChange={(e)=>this.setState({c:e.target.value})} />Vegan
            <input type="checkbox" value="Vegetarian"  onChange={(e)=>this.setState({c:e.target.value})}/>Vegetarian
            <br />
            {this.state.c}
            <input type="radio" value="Male" name="a" onChange={(e)=>this.setState({d:e.target.value})} />Male
            <input type="radio" value="Female" name="a"  onChange={(e)=>this.setState({d:e.target.value})}/>Female
            <br />
            {this.state.d}
           <textarea rows="10" cols="10" onChange={(e)=>this.setState({e:e.target.value})}></textarea>
            <br />
            {this.state.e}
            <input type="number" onChange={(e)=>this.setState({f:e.target.value})} />
            {this.state.f}
        
        </>
    }
}

export default MyCompE;