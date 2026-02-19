
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        try { (13n).asUintN(13n, f0, a5, f4, f0); } catch (e) {}
FuzzerInjectionPoint(7);
        const t6 = f1 ?? f4;
FuzzerInjectionPoint(8);
        t6();
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    const v13 = f4();
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
    f4();
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);