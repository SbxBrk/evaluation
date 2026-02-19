
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "number";
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(257);
FuzzerInjectionPoint(3);
--v0;
FuzzerInjectionPoint(4);
v3.includes(v0);
FuzzerInjectionPoint(5);