
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4--;
FuzzerInjectionPoint(4);
        const v8 = v4 != (v4 - v4++);
FuzzerInjectionPoint(5);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
            return v8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f9.name;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0(f0(), f0, f0));
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);