//fee collected:4500,4200,3000,3500,2800,3500)
//find total fee collected,for the loop is usd to acces the array with depnding on index

 let fee_collected= [4500,4200,3000,3500,2800,3500];
let sum=0;
for(let i=0;i<fee_collected.length;i++)
{
    sum=sum+fee_collected[i]
}
console.log("total fee: ",sum);

// for(fee of fee_collected)
// {
//     console.log(fee);
// }