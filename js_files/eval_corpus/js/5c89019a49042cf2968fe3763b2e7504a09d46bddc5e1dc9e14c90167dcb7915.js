
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 1621 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(4);
const v13 = new Float64Array(v11);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);