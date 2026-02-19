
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
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        Math.ceil(!v3);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
        f1 ** f1;
FuzzerInjectionPoint(10);
        return f1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);