
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(1024, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
v4.resize();
FuzzerInjectionPoint(3);