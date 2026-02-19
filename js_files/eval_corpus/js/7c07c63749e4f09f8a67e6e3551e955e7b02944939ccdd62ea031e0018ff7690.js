
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v5);
FuzzerInjectionPoint(3);
new Int32Array(v7);
FuzzerInjectionPoint(4);