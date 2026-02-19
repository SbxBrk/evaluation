
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5,6,-1,65536,-4096,8,10,10];
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(1453);
FuzzerInjectionPoint(3);
const v5 = new Uint8Array(v3);
FuzzerInjectionPoint(4);
v5.set(v0);
FuzzerInjectionPoint(5);