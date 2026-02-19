
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("R1").localeCompare("symbol", "symbol", []);
FuzzerInjectionPoint(2);