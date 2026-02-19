
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.566300705017051,7.020334890627669e+307];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 127 });
FuzzerInjectionPoint(3);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);