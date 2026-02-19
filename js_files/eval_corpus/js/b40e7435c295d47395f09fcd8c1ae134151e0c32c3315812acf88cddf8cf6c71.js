
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11,-46062,11,8402];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(2964);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);