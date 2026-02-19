
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 2147483647;
FuzzerInjectionPoint(3);
    const v5 = v4--;
FuzzerInjectionPoint(4);
    let v6 = v5 << v5;
FuzzerInjectionPoint(5);
    v6++;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
f0(v8, v8, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);