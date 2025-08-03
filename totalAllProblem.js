/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here
if ((area >= 0 && area <= 10**9)) {
  console.log(area / 2);
}


/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if ( money >= 10000 && money < 25000){
    console.log("Cycle");
}
else if (money >= 25000){
    console.log("Laptop");
}
else{
    console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here
for (var i = 1; i <= lastDay; i++)
if (i % 3 === 0){
    console.log(i + " - " + "medicine")
}
else{
     console.log(i + " - " + "rest")
}


/** Problem 04 - (Delete / Store) */
var fileName = "#pdfData.png";
//write your code here

if (fileName.includes(".pdf") || fileName.includes(".docx") || fileName[0].includes("#")) {
  console.log("Store");
} else {
  console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here

console.log(student.name + student.roll + "." + student.department + "@ph.ac.bd");



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var currentSalary = startingSalary;

for (var i = 0; i < experience; i++) {
  currentSalary = currentSalary * 1.05;
}


console.log(currentSalary.toFixed(2));
