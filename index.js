const car = {
  model: "Jaguar F-Pace",
  year: 2016,
  color: "yellow",
  used: false
};

let condition; 
  if (car.used) {
    condition = "used."
  } else {
    condition = "new."
  }

console.log("I'm looking for a " + car.color + " " + car.year + " " + car.model + " " + "that is" + " " + condition);
// ใช้ ${car.color} ${car.year} ... ในการเว้นวรรคก็ได้