
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 65536;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
("undefined").constructor.fromCharCode(-58759, -58759, v0).localeCompare();
FuzzerInjectionPoint(4);