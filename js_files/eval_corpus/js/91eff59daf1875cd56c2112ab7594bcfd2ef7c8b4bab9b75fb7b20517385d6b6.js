
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10000];
FuzzerInjectionPoint(2);
const v2 = /a{12z}X+/s;
FuzzerInjectionPoint(3);
v1[7] = /[U\cj\cJ\ci\cI\ck\cKTa??]/mdsgi;
FuzzerInjectionPoint(4);
JSON.stringify(v2, v1);
FuzzerInjectionPoint(5);