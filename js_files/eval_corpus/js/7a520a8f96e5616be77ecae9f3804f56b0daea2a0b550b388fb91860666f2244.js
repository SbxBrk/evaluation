
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        function f6() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        a3[Symbol] = f6;
FuzzerInjectionPoint(7);
        try { a3(); } catch (e) {}
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            f2(a4);
FuzzerInjectionPoint(10);
        } catch(e10) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f2(a1);
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
    const v12 = f2(f0, f2);
FuzzerInjectionPoint(17);
    v12.g = v12;
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0);
FuzzerInjectionPoint(21);