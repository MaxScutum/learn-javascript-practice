// 9.1. Class basic syntax

/*
class — template for creating similar objects.
Technically: a function (constructor) + methods on .prototype.
*/

alert("9.1. Class basic syntax");

// Basic syntax

/*
No commas between methods (not an object literal).
constructor() runs automatically on new.
*/

{
  class User {
    constructor(name) {
      this.name = name;
    }

    sayHi() {
      alert(this.name);
    }
  }

  let user = new User("John");
  user.sayHi(); // John
}

// What is a class?

{
  class User {
    constructor(name) {
      this.name = name;
    }
    sayHi() {
      alert(this.name);
    }
  }

  alert(typeof User); // function
  alert(User === User.prototype.constructor); // true
  alert(User.prototype.sayHi); // function code
  alert(Object.getOwnPropertyNames(User.prototype)); // constructor, sayHi
}

/*
Same idea without class:

function User(name) { this.name = name; }
User.prototype.sayHi = function() { alert(this.name); };
*/

// Not just syntactic sugar

/*
Differences from manual constructor:
- must call with new
- methods are non-enumerable
- code inside class is always strict
- string starts with "class..."
*/

{
  class User {
    constructor() {}
  }

  alert(typeof User); // function

  try {
    User(); // Error — need new
  } catch (err) {
    alert(err.message);
  }

  alert(User); // class User { ... }
}

// Class Expression

{
  let User = class {
    sayHi() {
      alert("Hello");
    }
  };

  new User().sayHi();
}

{
  // named — name visible only inside
  let User = class MyClass {
    sayHi() {
      alert(MyClass); // works
    }
  };

  new User().sayHi();

  try {
    alert(MyClass); // Error outside
  } catch (err) {
    alert("MyClass outside: " + err.message);
  }
}

{
  // create class dynamically
  function makeClass(phrase) {
    return class {
      sayHi() {
        alert(phrase);
      }
    };
  }

  let User = makeClass("Hello");
  new User().sayHi(); // Hello
}

// Getters / setters

{
  class User {
    constructor(name) {
      this.name = name; // calls setter
    }

    get name() {
      return this._name;
    }

    set name(value) {
      if (value.length < 4) {
        alert("Name is too short.");
        return;
      }
      this._name = value;
    }
  }

  let user = new User("John");
  alert(user.name); // John

  user = new User(""); // Name is too short.
}

// Computed names

{
  class User {
    ["say" + "Hi"]() {
      alert("Hello");
    }
  }

  new User().sayHi(); // Hello
}

// Class fields

/*
prop = value — set on each object, NOT on prototype.
(may need polyfill in very old browsers)
*/

{
  class User {
    name = "John";

    sayHi() {
      alert(`Hello, ${this.name}!`);
    }
  }

  let user = new User();
  user.sayHi(); // Hello, John!

  alert(user.name); // John
  alert(User.prototype.name); // undefined
}

// Bound methods via class fields

{
  class Button {
    constructor(value) {
      this.value = value;
    }

    click() {
      alert(this.value);
    }
  }

  let button = new Button("hello");
  setTimeout(button.click, 1000); // undefined — lost this
}

{
  // fix: field as arrow — this permanently bound
  class Button {
    constructor(value) {
      this.value = value;
    }

    click = () => {
      alert(this.value);
    };
  }

  let button = new Button("hello");
  setTimeout(button.click, 1000); // hello
}

/*
Summary:
class MyClass {
  prop = value;
  constructor(...) { ... }
  method(...) {}
  get/set something(...) {}
  [computed]() {}
}
→ constructor function + methods on prototype
*/

alert("The End of 9.1. Class basic syntax (timeout alerts may follow)");
