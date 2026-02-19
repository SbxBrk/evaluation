
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
const v2 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(3);
v2.numeric = 7;
FuzzerInjectionPoint(4);
("8").localeCompare(v1, "symbol", v2);
FuzzerInjectionPoint(5);