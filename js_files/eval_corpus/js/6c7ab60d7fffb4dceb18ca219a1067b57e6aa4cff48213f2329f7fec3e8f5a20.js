
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(64, { maxByteLength: 64 });
FuzzerInjectionPoint(2);
v4.resize();
FuzzerInjectionPoint(3);
const v7 = new BigUint64Array(v4);
FuzzerInjectionPoint(4);
const v8 = { ...v7 };
FuzzerInjectionPoint(5);