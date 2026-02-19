
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(159, { maxByteLength: "4294967297" });
FuzzerInjectionPoint(2);
const v7 = new Int16Array(v5);
FuzzerInjectionPoint(3);
v7[13] = 2.220446049250313e-16;
FuzzerInjectionPoint(4);