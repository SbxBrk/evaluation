
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
v7[17] = v7;
FuzzerInjectionPoint(4);
const v11 = new SharedArrayBuffer(125, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(5);
const v12 = new Uint8Array(v11);
FuzzerInjectionPoint(6);
v12.set(v7);
FuzzerInjectionPoint(7);