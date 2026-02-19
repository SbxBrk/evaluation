
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(3976);

v3[1766] = 234512.1868236265;

this.Float16Array.from(v3);