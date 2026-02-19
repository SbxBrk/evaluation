
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(6);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
            typeof F4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return eval(a3);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10();
FuzzerInjectionPoint(12);
    const v18 = f10(f10, f0, f10);
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    return v18;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0, f0, f0);
FuzzerInjectionPoint(18);