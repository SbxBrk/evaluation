
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
v1[1] = v1;
FuzzerInjectionPoint(3);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(4);
v1.includes(-2147483649, -2147483649);
FuzzerInjectionPoint(5);