
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        a2 & a2;
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1(f1);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(11);
        try { new a9(a8); } catch (e) {}
FuzzerInjectionPoint(12);
        return a9;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f7(3286, f0);
FuzzerInjectionPoint(15);
    return f7();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);