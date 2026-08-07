const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);
let price=document.querySelectorAll(".price")
let table=document.getElementById("table")

let sum=0
const getSum = () => {
	
  price.forEach((item)=>{
sum+=parseFloat(item.textContent.trim())
  })

	console.log(sum)
	let box=document.createElement("tr")
	box.innerHTML=`<td>total</td><td>${sum}</td>`
	table.append(box)
	
  
};

getSumBtn.addEventListener("click", getSum);

