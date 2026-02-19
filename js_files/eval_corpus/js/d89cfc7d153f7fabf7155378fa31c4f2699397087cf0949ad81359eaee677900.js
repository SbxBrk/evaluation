
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v6 = -f5;
FuzzerInjectionPoint(6);
    v6 &= 14;
FuzzerInjectionPoint(7);
    const t6 = ([503.8055372268486,7.589397287671613,697449.6978072859,-4.0]).constructor;
FuzzerInjectionPoint(8);
    t6(v6);
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0(f0, f0(), f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v11, v11, f0);
FuzzerInjectionPoint(14);