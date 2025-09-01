import React from 'react'

const Person = () => {
      // js variable created here
  const name ="binod"
   const age = 21

  //  objects
  const person ={
    name:"binod",
    age:"21",
    mail:"binodraj@nast.edu.np",
    clz:"NAST"
  }

   const product ={
    name:"I-phone",
    model:15,
    price:1000000}

    
    return (
    // using fragment
    <>    {/*  to return multiple components */}
    
    <div>
     <h1>Hi , i am {name}. i am {age} years old.</h1>

     <h2>using object</h2>
     <h1>name={person.name}</h1>
     <h2>age={person.age}</h2>
     <h2>mail={person.mail}</h2>
     <h2>college={person.clz}</h2>
    </div>
    <h1>
    name={product.name},
    model={product.model},
    price={product.price}
    </h1>
    <div>

    </div>
    </>
  )
}

export default Person
