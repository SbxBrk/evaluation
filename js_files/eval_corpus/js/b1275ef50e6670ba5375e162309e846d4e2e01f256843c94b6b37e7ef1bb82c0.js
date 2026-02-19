
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    function f8(a9) {
FuzzerInjectionPoint(3);
        return a9 ^ (a9 !== a9);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    try { f6(); } catch (e) {}
FuzzerInjectionPoint(6);
    return f8();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);