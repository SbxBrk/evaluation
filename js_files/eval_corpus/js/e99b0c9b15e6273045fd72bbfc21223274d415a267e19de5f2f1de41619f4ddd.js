
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "split";
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v5 = new Float64Array(16);
FuzzerInjectionPoint(4);
v5.includes(v1, 16);
FuzzerInjectionPoint(5);