
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["HE","HE","HE","HE"];
FuzzerInjectionPoint(2);
v2.numeric = -1;
FuzzerInjectionPoint(3);
("R1").localeCompare("HE", "HE", v2);
FuzzerInjectionPoint(4);