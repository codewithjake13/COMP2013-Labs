import "./App.css";
import ResortContainer from "./components/ResortContainer";
import data from "./data/data";

export default function App() {
  return (
    <>
      <h1>Resort Lite</h1>
      <ResortContainer data={data} />
    </>
  );
}