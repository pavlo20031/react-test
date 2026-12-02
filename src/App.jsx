import "./App.css";
// import { Fragment } from "react";


const text = "Hello world";
const message = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas autem na lorem";
const img = "https://i.pinimg.com/originals/e3/4c/e7/e34ce7bd961ed72d93d05c352f52e4ee.jpg"
const test = "girl"
const links = "https://www.instagram.com/"
const user = {
  name: "Pavlo",
  age: 67
}

function App() {
  return (
    <>
      <h1>{text}</h1>
      <p>
    {message}
      </p>
      <img src={img} alt={test} />
      <p>{user.name}</p>
      <p>{user.age}</p>
      <a href={links}>link</a>
    </>
  );
}

export default App;
