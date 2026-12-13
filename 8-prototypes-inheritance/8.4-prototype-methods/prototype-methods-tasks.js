// 8.4. Prototype methods. Task.

alert("8.4. Prototype methods. Task.");

// --- Task 1. Add toString to the dictionary (importance: 5) ---

/*
dictionary = Object.create(null) — no Object.prototype.
Add toString that returns Object.keys(this).join().
enumerable: false — so for..in doesn't show toString.
*/

{
  let dictionary = Object.create(null);

  Object.defineProperty(dictionary, "toString", {
    value() {
      return Object.keys(this).join();
    },
    // enumerable defaults to false with defineProperty
  });

  dictionary.apple = "Apple";
  dictionary.__proto__ = "test";

  for (let key in dictionary) {
    alert(key); // apple, then __proto__
  }

  alert(dictionary); // apple,__proto__
}

// --- Task 2. The difference between calls (importance: 5) ---

/*
Only the first call has this = rabbit → "Rabbit".

The other three call the same function, but this is the prototype
(or undefined in strict mode) → this.name is undefined.
*/

{
  function Rabbit(name) {
    this.name = name;
  }
  Rabbit.prototype.sayHi = function () {
    alert(this.name);
  };

  let rabbit = new Rabbit("Rabbit");

  rabbit.sayHi(); // Rabbit (this = rabbit)

  Rabbit.prototype.sayHi(); // undefined (this = Rabbit.prototype)
  Object.getPrototypeOf(rabbit).sayHi(); // undefined
  rabbit.__proto__.sayHi(); // undefined
}

alert("The End of 8.4. Prototype methods. Task.");
