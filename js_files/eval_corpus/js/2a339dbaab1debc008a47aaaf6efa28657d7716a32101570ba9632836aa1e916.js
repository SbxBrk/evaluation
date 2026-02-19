
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(4);
FuzzerInjectionPoint(2);
v3.push(1860);
FuzzerInjectionPoint(3);
const v7 = new Int32Array(7);
FuzzerInjectionPoint(4);
v7.set(v3);
FuzzerInjectionPoint(5);