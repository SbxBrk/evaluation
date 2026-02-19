
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 4096n << 4096n;
FuzzerInjectionPoint(2);
const v3 = v2 * v2;
FuzzerInjectionPoint(3);
const v4 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(4);
v4.numeric = 2286;
FuzzerInjectionPoint(5);
("R1").localeCompare(v3, "symbol", v4);
FuzzerInjectionPoint(6);