
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9223372036854775807,536870888,9223372036854775807,4,-669815298,32572];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(255);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);