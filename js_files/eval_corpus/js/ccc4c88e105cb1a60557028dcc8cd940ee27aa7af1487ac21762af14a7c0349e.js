
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000,1000,1000,1000];
FuzzerInjectionPoint(2);
v1.collation = 1000;
FuzzerInjectionPoint(3);
("R1").localeCompare("symbol", "symbol", v1);
FuzzerInjectionPoint(4);