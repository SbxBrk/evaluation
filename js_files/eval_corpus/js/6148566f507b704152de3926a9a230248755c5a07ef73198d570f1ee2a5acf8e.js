
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(3);
v8[1] = "-9007199254740991";
FuzzerInjectionPoint(4);
new Uint32Array(v8);
FuzzerInjectionPoint(5);