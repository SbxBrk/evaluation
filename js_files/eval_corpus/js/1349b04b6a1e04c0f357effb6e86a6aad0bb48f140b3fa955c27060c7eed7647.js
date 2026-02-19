
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("flatMap").toLocaleLowerCase(10000n);
FuzzerInjectionPoint(2);