
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4--;
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
        v4 !== (v4 << v4);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0, f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);