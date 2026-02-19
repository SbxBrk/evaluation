
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Int32Array.from([-9.755007893146134e+307,1.3641632525710445e+308,1000.0]);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);