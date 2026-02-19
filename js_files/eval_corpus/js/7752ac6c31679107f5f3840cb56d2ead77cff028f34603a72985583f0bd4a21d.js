
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
const v9 = new Float64Array(1621);
FuzzerInjectionPoint(4);
v9.sort();
FuzzerInjectionPoint(5);
new Int8Array(v6);
FuzzerInjectionPoint(6);