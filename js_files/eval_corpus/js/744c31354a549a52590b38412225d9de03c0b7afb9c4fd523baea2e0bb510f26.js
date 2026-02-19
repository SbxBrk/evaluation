
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [11,-46062,11,8402];
FuzzerInjectionPoint(2);
v1[128] -= v1;
FuzzerInjectionPoint(3);
new Int8Array(v1.flat(128));
FuzzerInjectionPoint(4);