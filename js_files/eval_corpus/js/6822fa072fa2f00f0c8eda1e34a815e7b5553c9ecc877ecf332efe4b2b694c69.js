
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[10] = 1.016223462159709e+308;
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(257, { maxByteLength: 2018 });
FuzzerInjectionPoint(4);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);