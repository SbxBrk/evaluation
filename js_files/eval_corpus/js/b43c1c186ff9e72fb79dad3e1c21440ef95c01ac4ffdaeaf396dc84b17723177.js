
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("undefined").constructor.fromCharCode(1, 9007199254740990).localeCompare();
FuzzerInjectionPoint(2);