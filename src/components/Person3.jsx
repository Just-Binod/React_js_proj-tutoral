import React from "react";

const Person3 = ({ name, age, college, pancard }) => {
  //   age > 18 ? console.log("i can drive") : console.log("i can't drive");
  return (
    <div>
      <h1>i am :{name}</h1>
      <h1>age: {age}</h1>
      <h1>study in :{college}</h1>
      <h3>{age > 18 ? <h1> you can drive</h1> : <h1> you can't drive </h1>}</h3>
      <h2>{pancard && <h1>you can purchase</h1>}</h2>
    </div>
  );
};

export default Person3;
