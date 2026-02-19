
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = JSON.rawJSON("4294967296");
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3.toJSON = v2;
FuzzerInjectionPoint(4);
JSON.stringify(v3);
FuzzerInjectionPoint(5);