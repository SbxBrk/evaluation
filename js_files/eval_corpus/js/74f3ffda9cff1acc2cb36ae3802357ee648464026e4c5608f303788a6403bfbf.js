
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("undefined").constructor.fromCharCode(255);
FuzzerInjectionPoint(2);
v3.italics(v3).fixed().toLowerCase();
FuzzerInjectionPoint(3);