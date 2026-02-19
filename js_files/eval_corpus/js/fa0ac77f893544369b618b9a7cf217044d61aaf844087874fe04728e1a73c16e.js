
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(5, { maxByteLength: 5 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
v7[0] = 1.2042775135010892e+308;
FuzzerInjectionPoint(4);