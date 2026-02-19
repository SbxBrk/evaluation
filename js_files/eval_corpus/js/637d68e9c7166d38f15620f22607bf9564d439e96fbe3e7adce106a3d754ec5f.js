
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([41008,268435441,65516,-4096,65535,0]).flat();
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);