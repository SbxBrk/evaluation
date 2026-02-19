
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("bigint").replace(/t/ug, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(2);