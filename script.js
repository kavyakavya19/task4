let transactions = [];

function addTransaction(){

let text = document.getElementById("text").value;
let amount = document.getElementById("amount").value;

if(text === "" || amount === ""){
alert("Please enter details");
return;
}

let transaction = {
text:text,
amount:Number(amount)
};

transactions.push(transaction);

document.getElementById("text").value="";
document.getElementById("amount").value="";

displayTransactions();
updateBalance();
}

function displayTransactions(){

let list = document.getElementById("list");
list.innerHTML="";

transactions.forEach((t,index)=>{

let li = document.createElement("li");

li.classList.add(t.amount>0 ? "income":"expense");

li.innerHTML = `
${t.text} : ₹${t.amount}
<button class="delete" onclick="deleteTransaction(${index})">X</button>
`;

list.appendChild(li);

});

}

function updateBalance(){

let balance = transactions.reduce((total,t)=> total + t.amount ,0);

document.getElementById("balance").innerText = balance;

}

function deleteTransaction(index){

transactions.splice(index,1);

displayTransactions();
updateBalance();

}