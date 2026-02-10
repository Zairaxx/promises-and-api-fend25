//Promises

// let groceryStore = {
//     hasBread: false
// }

const groceryShopping = () => {
    return new Promise((resolve,reject) => {
        if(groceryStore.hasBread === true){
            resolve("Hittade varor!")
        } else {
            reject("Hittade inte varorna")
        }
});
}

// console.log(groceryShopping());



// ASYNC PROMISE EXAMPLE

const buyDough = () => {

    console.log("Går till affären...")

    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Köpt deg. Degen är nu redo!") //Detta returnas vid resolve
        },2500)    
    })
}
const addToppings = () => {
    console.log("Lägger på ingredienser...")

    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Voila! En kebabpizza, redo att gå in i ugnen!")
        },1000)    
    })
}
const putInOven = () => {
    console.log("Pizza är nu i ugnen...")

    let correctTimer = false;

    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(correctTimer){
                resolve("Pizzan är nu redo att ätas upp!")
            } else {
                resolve("Pizzan brändes!")
            }
        },3000)    
    })
}
const eatPizza = () => {
    console.log("Smaklig måltid!")

    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Mums! Det var gott :)")
        },500)    
    })
}

//Promise Chain

// buyDough().then((input) => {
//     console.log(input);
//     return addToppings()
// }).then((input) => {
//     console.log(input);
//     return putInOven()})
// .then((input) => {
//     console.log(input)
//     return eatPizza()}
// ).then(input => console.log(input));

// Async/Await
const pizzaNight = async () => {

    let dough = await buyDough();
    console.log(dough)

    let toppings = await addToppings();
    console.log(toppings);

    let bakedPizza = await putInOven();
    console.log(bakedPizza);

    let foodTime = await eatPizza();
    console.log(foodTime);


}

// pizzaNight();



//API

let getData = async () => {
    // FETCH
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/users/100");

        // if(response.status !== 200){
        //     throw new Error("Data hittades ej!");
        // }

        let json = await response.json();
        
        let h2 = document.createElement("h2");
        h2.innerText = json.name
        document.body.append(h2);
    } catch(error) {
        let h2 = document.createElement("h2");
        h2.innerText = "Fel uppstod: " + error;
        document.body.append(h2);
    }

        // AXIOS
    // try {
    //     let response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
    //     let h2 = document.createElement("h2");
    //     h2.innerText = response.data.name

    //     // DOM Errors:
    //     let container = document.querySelector("#container");
    //     container.append(h2);
    // } catch(error) {
    //     console.log(error);
    //     let h2 = document.createElement("h2");
    //     h2.innerText = "Fel uppstod: " + error;
    //     document.body.append(h2);
    // }
}

getData();

// const fetch = () => {
//     return new Promise((resolve,reject) => {
//         if(findsData){
//             resolve(response)
//         } else {
//             reject(error)
//         }
//     })
// }


//setTimeout


//setInterval

setInterval(() => {
    let h2 = document.createElement("h2");
    h2.innerText = "Hej från setInterval"
    document.body.append(h2);
}, 3000)