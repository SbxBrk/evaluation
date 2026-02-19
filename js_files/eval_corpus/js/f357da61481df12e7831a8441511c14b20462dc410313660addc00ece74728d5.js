
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2615, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
v4.grow(2615);
FuzzerInjectionPoint(3);