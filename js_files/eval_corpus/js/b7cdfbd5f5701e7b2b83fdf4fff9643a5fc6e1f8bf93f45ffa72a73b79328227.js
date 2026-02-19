
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("floor").match(/\u{12345}/vg);
FuzzerInjectionPoint(2);