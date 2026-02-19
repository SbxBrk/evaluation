
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10n;
FuzzerInjectionPoint(2);
v0 **= 65536n;
FuzzerInjectionPoint(3);
constructor(65536n, 65536n).decodeURI(v0);
FuzzerInjectionPoint(4);