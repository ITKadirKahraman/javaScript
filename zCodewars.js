let arrr = ["aa", "bcs", "cesdd", "wertz", "a", "poiujkl"];

function cutIt(arr){
  //coding here...
  let short = arrr[0];
  let ar = [];
  for(let i = 0; i < arr.length; i++){
    if(short.length > arr[i].length){
        short = arr[i];
    }
  }  

  for(let i = 0; i < arr.length; i++){
    ar.push(arr[i].slice(0, short.length));
  }

  return [short, ar]; // eigentlich nur ar ohne []
}

console.log(cutIt(arrr));



let st = "ababc";
let c = "a";

function firstToLast(str, c) {
    let first = str.indexOf(c);
    let last = str.lastIndexOf(c);

    if(first === -1){
        return -1;
    }

    if(first === last){
        return 0;
    }

    return last - first;
}

console.log(firstToLast(st, c));


let s = "My name is Kadir.";
let separa = ",";


// Training JS #18: Methods of String object--concat() split() and its good friend join()

function splitAndMerge(string, separator) {
  
}