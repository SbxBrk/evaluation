
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(3);
Reflect.preventExtensions(v6);
FuzzerInjectionPoint(4);