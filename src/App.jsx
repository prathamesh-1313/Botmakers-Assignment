import "./App.css";
import { Category } from "./components/Category";
import { Main } from "./components/Main";

function App() {
  return (
    <>
      <div className=" mx-auto bg-[#141518] ">
        <Main />
        <div className="mt-3">
          {" "}
          <Category />
        </div>
      </div>
    </>
  );
}

export default App;
