
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 65002n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const v3 = v0 << v0;
FuzzerInjectionPoint(5);
constructor().decodeURI(v3);
FuzzerInjectionPoint(6);