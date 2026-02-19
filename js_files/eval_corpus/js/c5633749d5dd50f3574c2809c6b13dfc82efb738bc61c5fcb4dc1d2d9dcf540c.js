
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,-46884,11998];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(255, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v7 = new Int8Array(v6);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);