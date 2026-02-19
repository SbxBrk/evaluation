
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,-1000000000.0];
FuzzerInjectionPoint(2);
v1[5] = 1411735524;
FuzzerInjectionPoint(3);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(4);
v1["indexOf"](1411735524, "indexOf");
FuzzerInjectionPoint(5);