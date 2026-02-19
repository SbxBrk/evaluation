
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(2);
    const v20 = yield 65535;
FuzzerInjectionPoint(3);
    function f21() {
FuzzerInjectionPoint(4);
        return a17;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v20;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);