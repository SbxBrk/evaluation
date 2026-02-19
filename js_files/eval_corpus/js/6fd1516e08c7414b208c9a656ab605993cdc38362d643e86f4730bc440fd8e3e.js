
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
({}).constructor.entries(v6);
FuzzerInjectionPoint(4);