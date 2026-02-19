
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    function f0(a1, a2, a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    eval(f0.toString(f0, f0, f0, f0, f0));
FuzzerInjectionPoint(6);
} catch(e7) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);