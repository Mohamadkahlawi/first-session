//Frist task
// function patient(info){

//     let missingDataList=info.filter(ele=>ele.hasData==false)
//     let trearedImmediately=info.filter(ele=>ele.hasData==true &&ele.condition=='critical')
//     let regularTrearedList=info.filter(ele=>ele.hasData==true &&ele.condition=='normal')
//     regularTrearedList.sort((a,b)=>b.severity-a.severity)
//     return{
//         missingDataList,
//         trearedImmediately,
//         regularTrearedList
//     }
     
// }
// let list=[{name:'Ali',severity:3,hasData:true,condition:'critical'},
//           {name:'Mohamed',severity:1,hasData:false,condition:'normal'}, 
//           {name:'Mona',severity:5,hasData:true,condition:'critical'},
//           {name:'Abdo',severity:4,hasData:true,condition:'normal'},
//           {name:'Sara', severity:2, hasData:true, condition:'normal'},
//           {name:'Omar', severity:5, hasData:true, condition:'normal'},
// ]
// console.log(patient(list))

//Task two
//===1===
// function check(arr) {
//     for (let i = 0; i < arr.length - 1; i++) {
//         if (arr[i] > arr[i + 1]) {
//             return false;
//         }
//     }

//     return true;
// }

// console.log(check([1, 2, 3, 4, 5])); 
// console.log(check([1, 2, 5, 4, 6])); 

//===2===

// function calc(arr,num){
//     let res=arr.filter(ele=>ele>num)
//     return res
// }
// console.log(calc([1, 2, 3, 4, 5],3)); 

//===3===

// function plusOne(digits) {
     
//     for (let i = digits.length - 1; i >= 0; i--) {

        
//         if (digits[i] < 9) {
//             digits[i]++;
//             return digits;
//         }
//         digits[i] = 0;
//     }   
//     digits.unshift(1);
//     return digits;
// }
// console.log(plusOne([1,2,3]));
// console.log(plusOne([4,3,2,1]));
//===4===
// function removeDuplicates(nums) {
//     if (nums.length === 0) return 0;

//     let i = 0;

//     for (let j = 1; j < nums.length; j++) {
//         if (nums[i] !== nums[j]) {
//             i++;
//             nums[i] = nums[j];
//         }
//     }

//     return i + 1;
// }
// let nums = [1, 1, 2,3,3,2];

// let k = removeDuplicates(nums);

// console.log(k);              
// console.log(nums.slice(0,k)) 