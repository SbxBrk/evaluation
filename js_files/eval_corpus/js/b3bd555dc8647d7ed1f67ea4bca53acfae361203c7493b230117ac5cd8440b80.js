
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-38612,268435456,-24080];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(3);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);