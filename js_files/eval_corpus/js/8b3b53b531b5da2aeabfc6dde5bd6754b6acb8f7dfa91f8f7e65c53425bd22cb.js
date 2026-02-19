
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("d").replace(/\P{Any}?/dvsgi, /xyz{1,}^xxx$/vgy);