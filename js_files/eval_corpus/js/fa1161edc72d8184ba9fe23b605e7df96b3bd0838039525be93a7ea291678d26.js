
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\11a/mdsgi;
FuzzerInjectionPoint(2);
SharedArrayBuffer.__proto__ = v0;
FuzzerInjectionPoint(3);
v0.compile();
FuzzerInjectionPoint(4);