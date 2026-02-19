
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(2);
v1.numeric = -898;
FuzzerInjectionPoint(3);
("R1").localeCompare(1073741825n, "symbol", v1);
FuzzerInjectionPoint(4);