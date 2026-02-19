
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date("o", Date, "o", "9e");
FuzzerInjectionPoint(2);