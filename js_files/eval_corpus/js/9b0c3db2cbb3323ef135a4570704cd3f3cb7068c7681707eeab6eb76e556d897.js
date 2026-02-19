
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (1073741825).a;
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v6);
FuzzerInjectionPoint(4);
v8[58] = v1;
FuzzerInjectionPoint(5);