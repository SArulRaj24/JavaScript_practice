//filter the array by some condition
let cost=[34,56,123,34,564,54]
let less_than_100=cost.filter(x=>x<100)
console.log(less_than_100)

// reduce 

let total=cost.reduce((total,val)=>total+val)
console.log(total)

let arr2=[
    ['a','b','c'],
    ['d','b','c'],
    ['e','c','c'],
];
let cnt=arr2.flat().reduce( //flat => 2d array to 1d 
    (prevalue,currvalue)=>{
        if(prevalue[currvalue])
            prevalue[currvalue]++
        else
            prevalue[currvalue]=1
       return prevalue 
    }
,{});
console.log(cnt)