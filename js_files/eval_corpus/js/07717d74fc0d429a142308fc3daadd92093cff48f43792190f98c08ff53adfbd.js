
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2147483649,-65537,10,-4294967295,-9007199254740990,4294967297];
FuzzerInjectionPoint(2);
new Uint8Array(v0.flat(v0));
FuzzerInjectionPoint(3);