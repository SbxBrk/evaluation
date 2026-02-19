
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /foo(?<=bar)baz*/vgy;
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(v0, { maxByteLength: 129 });
FuzzerInjectionPoint(3);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(4);
({}).constructor.entries(v6);
FuzzerInjectionPoint(5);