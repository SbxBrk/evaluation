
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-1000000000000.0,NaN];
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(10000);
FuzzerInjectionPoint(3);
const v5 = new Float64Array(v4);
FuzzerInjectionPoint(4);
v5.set(v0);
FuzzerInjectionPoint(5);