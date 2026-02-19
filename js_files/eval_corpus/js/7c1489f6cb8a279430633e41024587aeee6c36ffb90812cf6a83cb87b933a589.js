
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);

const v4 = { __proto__: v3 };

v4.push(-6);

const t2 = this.Float16Array;

const v8 = new t2(v4);

v8.toSorted();