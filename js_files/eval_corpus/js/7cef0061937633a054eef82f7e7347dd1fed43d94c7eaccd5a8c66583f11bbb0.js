
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("undefined").constructor.fromCharCode(255).toLocaleUpperCase();
FuzzerInjectionPoint(2);