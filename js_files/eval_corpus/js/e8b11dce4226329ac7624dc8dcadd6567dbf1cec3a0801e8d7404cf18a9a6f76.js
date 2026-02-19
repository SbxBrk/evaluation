
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740991,-13,-4096,2,-1801584132,65536,4294967296,-2,1];
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(3);
const v5 = new Int32Array(v3);
FuzzerInjectionPoint(4);
v5.set(v0);
FuzzerInjectionPoint(5);