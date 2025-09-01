import React from "react";
import Person from "./Person";
//  importing a Person component
import Product from "./components/Product";
import Person3 from "./components/Person3";
const App = () => {
  return (
    <>
      {" "}
      {/* fragment is used */}
      <div>
        {/* <Product/>
    <p>----using props----</p>
    <Product title="galaxy s24 ultra" brand="samsung" price={100000}/>

         <Product title="xiomi pad 7" brand="xiomi" price={40000}/> */}
      </div>
      <div>
        {/* concept of props + ternary operator */}

        <Person3 name="binod" age={21} college="NAST" pancard={true} />
      </div>
    </>
  );
};

export default App;
