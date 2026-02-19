
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(2);
const v1 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(3);
v1.numeric = 7;
FuzzerInjectionPoint(4);
("R1").localeCompare(v0, "symbol", v1);
FuzzerInjectionPoint(5);