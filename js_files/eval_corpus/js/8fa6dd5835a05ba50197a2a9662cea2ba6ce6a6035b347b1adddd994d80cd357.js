
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,9.704858990234232];
FuzzerInjectionPoint(2);
const v3 = new Int32Array(16);
FuzzerInjectionPoint(3);
Reflect.apply(v3.indexOf, v3, v0);
FuzzerInjectionPoint(4);