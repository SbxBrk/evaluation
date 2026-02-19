
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(674);
FuzzerInjectionPoint(2);
v2.includes(Math.log(Int32Array));
FuzzerInjectionPoint(3);