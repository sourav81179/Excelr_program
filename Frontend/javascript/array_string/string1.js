let str="hello";
console.log(str);

console.log(str.length);//5
console.log(str[2]);//1
console.log(str[7]);//undefined

console.log(str.charAt(0));//h

console.log(str.toUpperCase());//HELLO
let str2="HELLO";
console.log(str2.toLowerCase());//hello

let str3="HELLO";
let str4="hello";
console.log(str3+""+str4);//concatention
console.log(str3.concat("",str4));
console.log(str`${str3} ${str4}`);//interpoliation

console.log(str.includes('1'));//true
console.log(str.includes('z'));//false

let str5="hello world welcome to javascript";
let arr=str5.split(" ");
console.console.log((arr));

console.log(str4.split('1'));
console.log(str3.split(' '));


let str6="java";
console.log(str6.padEnd(10,"*"));//java
console.log(str6.padStart(10,"script"));//javascript
console.log(str6.padStart(10,"*"));//*****java

let str7="java";
console.log(str7.replace('java','python'));//python
console.log(str7.replace('j','m'));

console.log(str7.repeat(5));


let str8="hello world";
console.log(str8.startWith('h'));//true
console.log(str8.startWith('e'));//false
console.log(str8.startWith('id'));//true

let str9="hello ";
console.log(str9.length);
let res=str9.trim();//remove white space trim(),trimStart(),trimEnd
console.log(res.length);

let str10="welcome";
console.log(str10.slice(0,3));//wel
console.log(str10.slice(0));//welcome
console.log(str10.slice(0,str10.length-1));

console.log(str10.substring(0,3));//wel

for(let i=0;i<str10.length;i++){
    if("aeiou".indexOf(str10[i])!=-1){
        console.log(str10[i]+" is a vowel");
    }
}

let arr2=[1,2,3,4,5]
let arr3=[6,7,8,9,10]
console.log(arr2.concat(arr3));

let arr4=[...arr2,...arr3];
console.log(arr4);

console.log(arr.slice(1,4));

let arr5=[101,102,103,104,105];
console.log("original",arr5);

let copied=Array.from(arr5);
console.log("copied",copied);

let res4=copied.splice(0,3,'T',"T","T");
console.log(res4);//[101,102,103]
console.log(copied);//['T','T','T']


console.log([10,20,30,40].splice(0,2));
console.log([10,20,30,40].splice(0,0));

console.log(['A','B','C','D'].join(":"));







let input=['orange','apple','banana','mango','grapes'];





