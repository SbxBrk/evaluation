
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v3 = new WeakMap();
FuzzerInjectionPoint(3);
const v4 = v3.set(v3);
FuzzerInjectionPoint(4);
v4.delete(v4);
FuzzerInjectionPoint(5);
v4.set(v1);
FuzzerInjectionPoint(6);