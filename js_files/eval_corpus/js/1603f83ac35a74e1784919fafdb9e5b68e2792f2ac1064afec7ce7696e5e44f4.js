
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(1994, { maxByteLength: 1994 });
FuzzerInjectionPoint(2);
v4.resize();
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v4);
FuzzerInjectionPoint(4);
v7.reverse();
FuzzerInjectionPoint(5);