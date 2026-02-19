
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return -4294967295 ^ a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v5;
FuzzerInjectionPoint(6);
    try { v5 = f0(); } catch (e) {}
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);