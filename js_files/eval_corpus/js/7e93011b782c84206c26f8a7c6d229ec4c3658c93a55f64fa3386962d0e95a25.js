
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 59429n;
FuzzerInjectionPoint(2);
(v2 >>= -52815n) >> 1000n;
FuzzerInjectionPoint(3);