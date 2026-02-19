
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(9, { maxByteLength: 9 });
FuzzerInjectionPoint(2);
v5.resize(8);
FuzzerInjectionPoint(3);