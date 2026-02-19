
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f1.length;
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
        f4 * 23588;
FuzzerInjectionPoint(11);
        return a7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);