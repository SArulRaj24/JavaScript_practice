let arr=["a",'b','fs','ds']
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

// for each loop ==> for of  yo grt value from arr
for(j of arr){
    console.log(j)
}

//for in ==> to access value in object

item={
    name:'alice',
    age:'34',
    gender:'male'
}
// to return key in item
for(let key in item){
    console.log(key)
}

//return value in item
for( value in item){
    console.log(item[value])
}

