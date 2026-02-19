
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
v6[8] = v6;
FuzzerInjectionPoint(4);
const v8 = new Uint16Array(v4);
FuzzerInjectionPoint(5);
v8.set(v6);
FuzzerInjectionPoint(6);