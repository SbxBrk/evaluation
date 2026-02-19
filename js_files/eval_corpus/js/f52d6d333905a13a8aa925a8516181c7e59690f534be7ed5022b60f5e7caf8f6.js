
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = [-Infinity,-1000000000.0];
FuzzerInjectionPoint(3);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(4);
const v3 = v0.constructor;
FuzzerInjectionPoint(5);
v3.seal(v1);
FuzzerInjectionPoint(6);
v3.freeze(v1);
FuzzerInjectionPoint(7);