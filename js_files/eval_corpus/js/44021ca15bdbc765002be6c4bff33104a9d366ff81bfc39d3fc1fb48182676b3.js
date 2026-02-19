
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v4 = ~105;
FuzzerInjectionPoint(3);
("undefined").constructor.fromCharCode(v4).concat(v1).slice(true);
FuzzerInjectionPoint(4);