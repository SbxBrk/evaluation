
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483649,35359,-1944334241,-8,6];
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(3);
const v5 = new Int8Array(v3);
FuzzerInjectionPoint(4);
v5.set(v0);
FuzzerInjectionPoint(5);