
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        a2 < a2;
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v7;
FuzzerInjectionPoint(7);
    try { v7 = f1(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);