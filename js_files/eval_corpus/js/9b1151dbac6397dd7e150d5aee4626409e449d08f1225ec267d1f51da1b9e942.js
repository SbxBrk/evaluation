
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/M.((?!(a))\1[\P{Any}])/ud;
FuzzerInjectionPoint(2);