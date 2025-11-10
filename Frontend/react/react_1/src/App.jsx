import './App.css'

function App() {
  let style={
    color:'red',
    backgroundColor:'yellow',
  }
  return (
  <div>
    <h1 style={{color:'red',backgroundColor:'yellow'}}>Hello world</h1>
     <h1 style={style}>Hello JS</h1>
  </div>
  )
  
}
export default App;