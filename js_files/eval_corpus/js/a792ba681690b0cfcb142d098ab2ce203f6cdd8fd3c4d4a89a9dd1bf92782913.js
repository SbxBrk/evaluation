
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
        a5 ?? a5;
FuzzerInjectionPoint(7);
        const v9 = f1 * 23588;
FuzzerInjectionPoint(8);
        const v10 = v9 ** v9;
FuzzerInjectionPoint(9);
        v10 + v10;
FuzzerInjectionPoint(10);
        return f1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { f3(f3, f1, f3); } catch (e) {}
FuzzerInjectionPoint(13);
    f3();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);