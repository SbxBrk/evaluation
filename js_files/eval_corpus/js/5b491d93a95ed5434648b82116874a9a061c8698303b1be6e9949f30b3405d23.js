
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 105 === 105;
FuzzerInjectionPoint(2);
const v3 = ~105;
FuzzerInjectionPoint(3);
const v6 = ("undefined").constructor.fromCharCode(v3);
FuzzerInjectionPoint(4);
v6.concat(Set).slice(v2).lastIndexOf(v6);
FuzzerInjectionPoint(5);