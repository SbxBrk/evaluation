
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
v1.subarray();
FuzzerInjectionPoint(3);
const v5 = new Int8Array(3888);
FuzzerInjectionPoint(4);
v5[953];
FuzzerInjectionPoint(5);