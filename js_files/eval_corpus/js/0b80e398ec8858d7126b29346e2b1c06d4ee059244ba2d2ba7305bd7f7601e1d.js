
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
eval <<= eval;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    eval(eval);
FuzzerInjectionPoint(4);
} catch(e2) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);