
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("undefined").constructor.fromCharCode(-58759, -58759, 65536).localeCompare();
FuzzerInjectionPoint(2);