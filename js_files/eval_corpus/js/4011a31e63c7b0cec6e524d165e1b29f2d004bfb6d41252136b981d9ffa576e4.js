
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(16, { maxByteLength: 128 });
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);
v4.resize();
FuzzerInjectionPoint(4);