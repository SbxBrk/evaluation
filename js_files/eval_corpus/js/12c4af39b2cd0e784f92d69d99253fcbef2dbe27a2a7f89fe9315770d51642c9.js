
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[23588] = -163530867;
FuzzerInjectionPoint(3);
let [...v3] = v0;
FuzzerInjectionPoint(4);
v3.shift();
FuzzerInjectionPoint(5);