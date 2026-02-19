
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 10;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    let v6 = v4 / v4;
FuzzerInjectionPoint(5);
    v6++;
FuzzerInjectionPoint(6);
    return a3 ** v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
f0(f0, v9, v9);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);