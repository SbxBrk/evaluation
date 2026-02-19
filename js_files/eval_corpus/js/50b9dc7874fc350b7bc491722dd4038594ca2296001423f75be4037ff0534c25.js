
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1088;
FuzzerInjectionPoint(2);
const v1 = ++v0;
FuzzerInjectionPoint(3);
("63515").constructor.fromCodePoint(v1).toLocaleUpperCase().toLowerCase();
FuzzerInjectionPoint(4);