
//Ahmed Mohamed Soliman Mohamed El-sayed


// example 13  Basic Mathematical Operations
// function basicOp(operation, num1, num2) {
//     switch (operation) {
//         case '+':
//           return num1 + num2;              // جمع
//         case '-':
//           return num1 - num2;              // طرح
//         case '*':
//           return num1 * num2;              // ضرب
//         case '/':
//           return num2 !== 0 ? num1 / num2  : "خطأ: القسمة على صفر!"; //
//         default:
//           return "عملية غير صحيحة!";
//       }
//     }

//   console.log(basicOp('+', 4, 7));   // 11
//   console.log(basicOp('-', 15, 18)); // -3
//   console.log(basicOp('*', 4, 7)); 
//   console.log(basicOp('/', 36, 6)); 











// Example 14  To Square Root or Not

// function processNumbers(numbers) {
//     return numbers.map(num => {
//       const sqrt = Math.sqrt(num);
      
//       if (Number.isInteger(sqrt)) {
//         return sqrt; // perfect square → replace with square root
//       } else {
//         return num * num; // not perfect square → square it
//       }
//     });
//   }
  
  
//   const input = [4, 7, 9, 2, 16, 5]; 
//   const output = processNumbers(input);
//   console.log(output); // [2, 49, 3, 4, 4, 25]












// Example 15 Count by X

// function countBy(x, n) {
//     const result = [];
  
//     for (let i = 1; i <= n; i++) {  
//       result.push(x * i);
//     }

  
//     return result;
//   }
  
//   console.log(countBy(2, 5)); // [2, 4, 6, 8, 10]
//   console.log(countBy(3, 4)); // [3, 6, 9, 12]











// Example 16 Remove String Spaces

// function remove_Spaces(str) {
//     return str.split('_').join('');
//   }

//   console.log(remove_Spaces("H_e_l_l_o W_o_r_l_d")); // "HelloWorld"