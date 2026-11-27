// 8.4. Prototype methods, objects without __proto__

/*
Modern ways (prefer these):
Object.getPrototypeOf(obj)
Object.setPrototypeOf(obj, proto)
Object.create(proto[, descriptors])

obj.__proto__ getter/setter — outdated (Annex B).
OK in literal only: { __proto__: ... }
*/

alert("8.4. Prototype methods, objects without __proto__");

// Object.create / getPrototypeOf / setPrototypeOf

{
  let animal = {
    eats: true,
  };

  let rabbit = Object.create(animal); // ≈ { __proto__: animal }

  alert(rabbit.eats); // true
  alert(Object.getPrototypeOf(rabbit) === animal); // true

  Object.setPrototypeOf(rabbit, {}); // change prototype
}

{
  // create + descriptors
  let animal = {
    eats: true,
  };

  let rabbit = Object.create(animal, {
    jumps: {
      value: true,
    },
  });

  alert(rabbit.jumps); // true
}

{
  // exact shallow clone (prototype + all flags/accessors)
  let obj = {
    name: "John",
  };

  let clone = Object.create(
    Object.getPrototypeOf(obj),
    Object.getOwnPropertyDescriptors(obj),
  );

  alert(clone.name); // John
  alert(Object.getPrototypeOf(clone) === Object.getPrototypeOf(obj)); // true
}

/*
Don't change [[Prototype]] on existing objects if speed matters.
Engines optimize fixed prototypes — setPrototypeOf / __proto__= is slow.
Set prototype once at creation.
*/

// "Very plain" objects — dictionary without __proto__ trap

{
  // bug with normal object as map
  let obj = {};
  let key = "__proto__";

  obj[key] = "some value";
  alert(obj[key]); // [object Object] — assignment ignored / weird
}

{
  // Map — always fine
  let map = new Map();
  map.set("__proto__", "some value");
  alert(map.get("__proto__")); // some value
}

{
  // Object.create(null) — no prototype, no __proto__ getter
  let obj = Object.create(null);
  // or: { __proto__: null }

  let key = "__proto__";
  obj[key] = "some value";
  alert(obj[key]); // some value
}

{
  // downside: no inherited methods (toString etc.)
  let obj = Object.create(null);

  try {
    alert(obj); // Error — no toString
  } catch (err) {
    alert("no toString: " + err.message);
  }

  // Object.* still work — not on the prototype
  obj.hello = "你好";
  obj.bye = "再见";
  alert(Object.keys(obj)); // hello,bye
}

/*
Summary:
- create: Object.create(proto) or { __proto__: proto }
- get/set: getPrototypeOf / setPrototypeOf
- avoid changing prototype later (perf)
- Object.create(null) = pure dictionary (any keys safe)
*/

alert("The End of 8.4. Prototype methods");
