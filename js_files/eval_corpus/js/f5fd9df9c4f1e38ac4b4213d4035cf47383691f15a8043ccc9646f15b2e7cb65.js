
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "split";
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = new Float64Array(16);
FuzzerInjectionPoint(4);
v4.includes(v0);
FuzzerInjectionPoint(5);