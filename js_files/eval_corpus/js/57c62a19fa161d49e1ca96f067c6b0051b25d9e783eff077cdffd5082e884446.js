
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    eval("sign");
FuzzerInjectionPoint(3);
} catch(e4) {
FuzzerInjectionPoint(4);
    Date.parse(e4.stack);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);