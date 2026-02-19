
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 6;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = new Uint16Array(v0);
FuzzerInjectionPoint(4);
v3.sort();
FuzzerInjectionPoint(5);