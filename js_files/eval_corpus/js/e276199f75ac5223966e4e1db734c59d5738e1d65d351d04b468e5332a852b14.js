
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v4);
FuzzerInjectionPoint(3);
Proxy--;
FuzzerInjectionPoint(4);
v7.lastIndexOf(Proxy);
FuzzerInjectionPoint(5);