/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

let cookRice =()=>{
console.log("Rice starting...");
for(let i =0 ; i<10000000000; i++){

}
   console.log("Rice done!");
}

// Non-blocking version


let cookRiceAsync =()=>{
   console.log("Rice starting...");
   setTimeout(()=>{
      console.log("Rice done!");
   }, 1000)
}

   cookRice();
   console.log("Am Farouk yells at the next customer");
   cookRiceAsync();
   console.log("Am Farouk yells at the next customer");

   //the Async one lets yelling immediately but the blocking one freezed him
// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

let orderRice =(callback:(mes:string)=>void)=>{

console.log("Calling the rice supplier...");
setTimeout(() => {
   callback("Rice delivered!");
}, 1000);

}

orderRice((msg)=>{console.log(msg)})

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

let koshariOrder = new Promise<string>((resolve, reject) => {
   setTimeout(()=>{
      resolve("Order ready! 🍝");
   },2000)
      
   }).then((res)=>{console.log(res)}).catch((err)=>{console.log(err)});


   let sauceOrder = new Promise<string>((resolve, reject) => {
      reject("We're out of da2a!");
   }).then((res)=>{console.log(res)}).catch((err)=>{console.log(err)});




// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

let getRice = (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Rice ready");
    }, 1000);
  });
};

let getChickpeas = (rice: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Chickpeas ready, rice was: " + rice);
    }, 1000);
  });
}

let getSauce = (chickpeas: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Sauce added, previous: " + chickpeas);
    }, 1000);
  });
}

getRice()
  .then((rice) => getChickpeas(rice))
  .then((chickpeas) => getSauce(chickpeas))
  .then((finalOrder) => {
    console.log(finalOrder);
  })
  .catch((error) => {
    console.error("Error in the order pipeline:", error);
  });



// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(){
   try {
      const rice = await getRice();
      const chickpeas = await getChickpeas(rice);
      const finalOrder = await getSauce(chickpeas);
      console.log(finalOrder);
   } catch (error) {
      console.error("Error :", error);
   }
} 
makeKoshari();

