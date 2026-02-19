
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1453);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array(v2);
FuzzerInjectionPoint(3);
v4.set([9223372036854775807,536870888,9223372036854775807,4,-669815298,32572]);
FuzzerInjectionPoint(4);