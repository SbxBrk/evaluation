
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 10;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v7 = -(v4 / v4);
FuzzerInjectionPoint(5);
    v7 + v7;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, v10, f0);
FuzzerInjectionPoint(11);