
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-65537];
FuzzerInjectionPoint(2);
v1[4] = -65535;
FuzzerInjectionPoint(3);
new Int8Array(1347059901);
FuzzerInjectionPoint(4);
v1.unshift(-16);
FuzzerInjectionPoint(5);