
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array);
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
const v5 = new Uint32Array(237);
FuzzerInjectionPoint(4);
v5.constructor = v2;
FuzzerInjectionPoint(5);
v5.slice();
FuzzerInjectionPoint(6);