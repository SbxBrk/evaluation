
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Symbol.species;
FuzzerInjectionPoint(2);
gc[v2] = gc;
FuzzerInjectionPoint(3);
const v5 = gc({ execution: "async" });
FuzzerInjectionPoint(4);
v5.constructor = gc;
FuzzerInjectionPoint(5);
try { v5.then("async", v2, v2, v5); } catch (e) {}
FuzzerInjectionPoint(6);