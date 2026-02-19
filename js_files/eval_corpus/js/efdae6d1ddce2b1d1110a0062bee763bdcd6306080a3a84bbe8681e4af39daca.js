
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4--;
FuzzerInjectionPoint(4);
        const v6 = v4++;
FuzzerInjectionPoint(5);
        v6 + v6;
FuzzerInjectionPoint(6);
        v4 != (v4 << v4);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0();
FuzzerInjectionPoint(11);
f0(v10, f0, v10);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);