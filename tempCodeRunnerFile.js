const higherOrder = (input) => {
  console.log("higherOrder");
  console.log(input);

  const lowerOrder = (a) => {
    console.log("lowerOrder", a);
};
  return lowerOrder;
};
const input = higherOrder();
input();
