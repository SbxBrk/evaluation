
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0.push(v0);
FuzzerInjectionPoint(3);
const v3 = ({}).constructor;
FuzzerInjectionPoint(4);
v3.entries(v3.seal(v0));
FuzzerInjectionPoint(5);