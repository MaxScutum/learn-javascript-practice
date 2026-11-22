// 8.2. F.prototype. Task.

alert("8.2. F.prototype. Task.");

// --- Task 1. Changing "prototype" (importance: 5) ---

/*
1) true
   Rabbit.prototype = {} affects only NEW objects.
   rabbit already has [[Prototype]] = old { eats: true }.

2) false
   We change the SAME prototype object that rabbit uses.
   Rabbit.prototype.eats = false → rabbit.eats is false.

3) true
   delete rabbit.eats deletes own property — rabbit has none.
   Looks up prototype → eats: true still there.

4) undefined
   delete Rabbit.prototype.eats removes eats from the prototype.
   Lookup finds nothing.
*/

{
  function Rabbit() {}
  Rabbit.prototype = {
    eats: true,
  };

  let rabbit = new Rabbit();

  Rabbit.prototype = {};

  alert(rabbit.eats); // true
}

{
  function Rabbit() {}
  Rabbit.prototype = {
    eats: true,
  };

  let rabbit = new Rabbit();

  Rabbit.prototype.eats = false;

  alert(rabbit.eats); // false
}

{
  function Rabbit() {}
  Rabbit.prototype = {
    eats: true,
  };

  let rabbit = new Rabbit();

  delete rabbit.eats;

  alert(rabbit.eats); // true
}

{
  function Rabbit() {}
  Rabbit.prototype = {
    eats: true,
  };

  let rabbit = new Rabbit();

  delete Rabbit.prototype.eats;

  alert(rabbit.eats); // undefined
}

// --- Task 2. Create an object with the same constructor (importance: 5) ---

/*
Works when constructor is preserved on the prototype (default).
Fails if we replace prototype and forget constructor.
*/

{
  // works — default prototype has constructor: User
  function User(name) {
    this.name = name;
  }

  let obj = new User("John");
  let obj2 = new obj.constructor("Pete");

  alert(obj2.name); // Pete
  alert(obj2 instanceof User); // true
}

{
  // fails — prototype replaced, no constructor → Object
  function User(name) {
    this.name = name;
  }

  User.prototype = {}; // lost constructor: User

  let obj = new User("John");
  let obj2 = new obj.constructor(); // ≈ new Object()

  alert(obj2.name); // undefined
  alert(obj2 instanceof User); // false
}

alert("The End of 8.2. F.prototype. Task.");
