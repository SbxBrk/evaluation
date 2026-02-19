
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v5 = v4--;
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
        function f7(a8) {
FuzzerInjectionPoint(6);
            const v10 = [WeakSet];
FuzzerInjectionPoint(7);
            const v11 = { __proto__: v10 };
FuzzerInjectionPoint(8);
            return v10.pop();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7(v5);
FuzzerInjectionPoint(11);
        f7();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);