
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(2);
v1[7] = -9007199254740992;
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(4);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(5);
v6.set(v1);
FuzzerInjectionPoint(6);