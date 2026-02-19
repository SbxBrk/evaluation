
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
({}).constructor.seal(v1);
FuzzerInjectionPoint(3);
v1.includes(Array, -1370502180);
FuzzerInjectionPoint(4);