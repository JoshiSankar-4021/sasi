document.getElementById("heading1").innerHTML="DOM IS AWESOME";

let p=document.getElementById("paragraph1");
p.innerHTML="DOm is easy to learn";


function addRow(){
    let table=document.getElementById("table1");

    let newrow=table.insertRow();

    let cell1=newrow.insertCell(0);
    let cell2=newrow.insertCell(1);
    let cell3=newrow.insertCell(2);

    cell1.innerHTML="4";
    cell2.innerHTML="Joshi";
    cell3.innerHTML="26";
}
addRow();
console.log(document)




