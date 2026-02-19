
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10];
FuzzerInjectionPoint(2);
v0.length = 5;
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(4);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(5);
v6.set(v0);
FuzzerInjectionPoint(6);