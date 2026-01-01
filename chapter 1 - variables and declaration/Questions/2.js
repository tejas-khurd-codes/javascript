let a = 10; // global
{
  let a = 20; // block
  console.log("Inside: ", a);
}
console.log("outside:", a);