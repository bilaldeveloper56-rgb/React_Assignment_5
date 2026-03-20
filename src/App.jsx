import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Counter from "./Compenents/Counter";
import Product from "./Compenents/Product";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-100 h-[100vh]">
      <Counter />
      <div className="flex justify-center gap-5">

      <Product
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
        title="Laptop"
        description="Powerful performance for work, study, and gaming."
      />
      <Product
        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
        title="Phone"
        description="Experience lightning-fast performance with a sleek design."
      />
      <Product
        image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
        title="Headphones"
        description="Enjoy crystal-clear sound with deep bass."
      />
      </div>
    </div>
  );
}

export default App;
