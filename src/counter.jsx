export default function Counter(){
    const counterstyle={
        border:'2px solid green'
    }
    return(
        <div style={counterstyle}>
            <h2>count: </h2>
            <button>Add</button>
        </div>
    )
}