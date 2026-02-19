
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
v3.setHours("setYear", -1e-15, "setYear", -1e-15);
FuzzerInjectionPoint(3);