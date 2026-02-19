
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
v3[3] = -9007199254740992;
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(10000);
FuzzerInjectionPoint(4);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(5);
v7.set(v3);
FuzzerInjectionPoint(6);