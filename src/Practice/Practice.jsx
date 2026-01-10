
// /src/Practice/Practice.jsx
// 1--destructuring-object destructuring=
// function Practice() {
//     const user = {
//     FirstName: "John Doe",
//     lastName: "Smith",
//     age: 30,
//     occupation: "Software Developer"

// }
// const { FirstName, lastName, age, occupation } = user;
// console.log(` ${FirstName}, ${lastName}, ${age}, ${occupation}`);

//   return (
//     <div>Practice
//         <h1>{FirstName}, {lastName}, {age}, {occupation}</h1>
//     </div>
//   )
// }
// export default Practice
///////////////////////////////////////////////////////////////


// /2--spread operator-can coppy all entries from one object to another object
// import React from 'react'

// function Practice() {
//     const  person1 = {
//         FirstName: "John",
//         lastName: "Doe",
//         age: 25
//     };
//     const newPerson = {
//         ...person1,
//         occupation: "Software Developer",
//         age: 30  //overriding age property
//     }
//     console.log(person1);
//     console.log(newPerson);
    

//   return (
//     <div>
//        practicd
//     </div>

//   )
// }

// export default Practice


// //3-map- chnage items and turn the data into jsx to display in ui
import React from 'react'

// function Practice() {
//   const products= [
//     {id:1, name:"Laptop", price:1000},
//     {id:2, name:"Phone", price:500},
//     {id:3, name:"Tablet", price:300}
//   ]
//   const display = products.filter((pro) => pro.price >400);
//   console.log("yes present",display);

  
//   return (
//     <div>
//       <h1>Product List</h1>
//       <ul>
//         {
//           products.map((product)=>(
//             <li key={product.id}>{product.name} - ${product.price}</li>
//           ))
//         }
//       </ul>
      
//     </div>
//   )
// }

// export default Practice

//filter - choose items and return plain object so cant be displayed in ui
// only product choose of over 500 price and
// function Practice() {
//   const products= [
//     {id:1, name:"Laptop", price:1000},
//     {id:2, name:"Phone", price:500},
//     {id:3, name:"Tablet", price:300},
//     {id:4, name:"Monitor", price:600},
//     {id:5, name:"Keyboard", price:200},
//     {id:6, name:"Mouse", price:5000}


//   ]
//   const display = products.filter((pro) => pro.price >400);
//   console.log("yes present",display);

  
//   return (
//     <div>
//       <h1>Product List</h1>
//       <ul>
//         {
//           products
//           .filter((pro)=> pro.price> 500)
//           .map((pro)=>(
//             <li key={pro.id}>{pro.name} - {pro.price}</li>

//           ))

//         }
//       </ul>
      
//     </div>
//   )
// }


////////////////////////////
// find returns one object (the first match) , if nothing matches it returns undefined
// quest-// find a single product whose price is > 500
// used with &&, ?:, ?., if,




// function Practice() {
//   const products = [
//   { id: 1, name: "Phone", price: 300 },
//   { id: 2, name: "Laptop", price: 1200 },
//   { id: 3, name: "Headphones", price: 100 }
// ];

// // find
// const display = products.find((pro) => pro.price > 500);
//  if (!display) {
//   return <p>No product found with price greater than 500.</p>;
// }



//   return (
//     <div>
//        {/* <ul>
//          {display && (
//           <li>{display.name} - {display.price}</li>
//          )}
//        </ul> */}


//        {/* <ul>
//         {display ? <li>{display.name} - {display.price}</li> : null} {/* Display the found product */}
//        {/* </ul> */}


//         {/* optional channing */}
//        {/* <ul>
//         {display?.name && <li>{display.name} - {display.price}</li>}
//        </ul> */}


//          {/* <p>{display.name} - {display.price}</p> */}


      
//     </div>
//   )
// }

// export default Practice

///////////////////////////////////////////////////
// includes- returns true/false




// Use includes to search, filter to keep matches, and map to display them in the UI.
// q-find the products whose name starts with "lap"
// -filter+ includes+map

// function Practice() {
//   const products = [
//   { id: 1, name: "Phone", price: 300 },
//   { id: 2, name: "Laptop", price: 1200 },
//   { id: 3, name: "Headphones", price: 100 }
// ];
// const search = "lap"
// const display = products.filter((product) => (
//   product.name.toLowerCase().includes(search.toLowerCase())
// ))


//   return (
//     <div>
//         <h1>Product List</h1>
//         {
//           display.map((product) => (
//             <li key={product.id}>{product.name} - {product.price}</li>
//           ))
//         }
//     </div>
//   )
// }

// export default Practice

/////////// ternary operator
//q- display "expensive" if product price > 300 else "affordable"
function Practice() {
  const products = [
    { id: 1, name: "Phone", price: 300 },
    { id: 2, name: "Laptop", price: 1200 },
    { id: 3, name: "Headphones", price: 100 }
  ];

  return (
    <div>
      <h1>Product List</h1>
     {
      products.map((pro)=>(
        <li>{pro.name} - {pro.price} - {pro.price >300 ?"oops expensive":"cheap"}</li>

      ))
     }
    </div>
  )
}

export default Practice