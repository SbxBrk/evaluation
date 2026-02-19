
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(v0, { maxByteLength: 536870889 });
FuzzerInjectionPoint(3);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(4);
const v7 = { ...v6 };
FuzzerInjectionPoint(5);