
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(16, { maxByteLength: 463 });
FuzzerInjectionPoint(2);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(3);
new Float64Array(v8);
FuzzerInjectionPoint(4);