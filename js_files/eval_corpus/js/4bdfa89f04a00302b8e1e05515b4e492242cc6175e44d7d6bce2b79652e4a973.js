
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-268435456,-4294967297,268435441,47072,-1416142065,15,-23763]).flat();
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(1024, { maxByteLength: 2018 });
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);