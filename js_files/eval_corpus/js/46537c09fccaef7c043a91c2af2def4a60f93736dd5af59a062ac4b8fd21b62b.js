
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(2169);
FuzzerInjectionPoint(2);
v2["reverse"]();
FuzzerInjectionPoint(3);
Math.log(Int32Array ^ Int32Array);
FuzzerInjectionPoint(4);