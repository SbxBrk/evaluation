
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("undefined").constructor.fromCharCode(305);
FuzzerInjectionPoint(2);
("function").replaceAll(v3.toLocaleUpperCase(305, v3, v3));
FuzzerInjectionPoint(3);