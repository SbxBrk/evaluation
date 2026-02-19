
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,-1000000000.0];
FuzzerInjectionPoint(2);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(3);
v1["indexOf"](Int16Array, "indexOf");
FuzzerInjectionPoint(4);