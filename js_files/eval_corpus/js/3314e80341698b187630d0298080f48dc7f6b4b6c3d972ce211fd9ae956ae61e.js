
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
const v7 = { ...v6 };
FuzzerInjectionPoint(4);