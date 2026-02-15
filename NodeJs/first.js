console.log("First Process");
setTimeout(() => {
  console.log("First Process Timeout");
});
Promise.resolve().then(() => {
  console.log("First Process Promise");
});
console.log("Fourth");

