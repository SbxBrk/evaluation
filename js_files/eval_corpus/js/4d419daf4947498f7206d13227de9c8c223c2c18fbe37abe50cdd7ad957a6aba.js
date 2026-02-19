
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = a1 <= a1;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f0();
FuzzerInjectionPoint(7);
const v7 = f0(v6, v6, v6);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0, v7, f0);
FuzzerInjectionPoint(10);