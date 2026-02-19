
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.from([2102127019,-11,255,5]);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(1);
FuzzerInjectionPoint(3);
v5[0] = v5;
FuzzerInjectionPoint(4);