
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const t2 = a8.tan;
FuzzerInjectionPoint(4);
        new t2();
FuzzerInjectionPoint(5);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(6);
            a14 ?? a8;
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f5(Math, f0, Math); } catch (e) {}
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);