
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(13, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
v5.resize(209);
FuzzerInjectionPoint(3);