// function getUser() { return { name: "Ann" } }

// const getUser = (name) => {name: name };

const orders = [
    { id: 1, status: "paid", amount: 1200 },
    { id: 2, status: "cancelled", amount: 500 },
    { id: 3, status: "paid", amount: 800 },
    { id: 4, status: "pending", amount: 300 },
];

const filtering = orders.filter((order) => order.status == "paid" )
// console.log(filtering, 'Filtering order')

const descending = orders.sort((a, b) => b.id - a.id);
// console.log(descending, 'Desc order');

// Create a function, that can extract number after ":" in test string. Input to the function - string(e.g. "A:80"), return value - number(e.g. 80)
const testString = "A:80"

function extractNum(number){
    const eighty = number.split(":");
    return eighty[1]

}
console.log(extractNum(testString), "Extract")