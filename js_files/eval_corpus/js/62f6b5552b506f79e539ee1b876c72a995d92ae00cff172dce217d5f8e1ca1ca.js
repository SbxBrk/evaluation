
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 536870889;
FuzzerInjectionPoint(3);
    const v5 = v4--;
FuzzerInjectionPoint(4);
    const v6 = v5 % v5;
FuzzerInjectionPoint(5);
    return v6 * v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9, v9, f0);
FuzzerInjectionPoint(11);