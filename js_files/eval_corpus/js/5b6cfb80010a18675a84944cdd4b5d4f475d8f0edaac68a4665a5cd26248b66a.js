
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
        const v8 = v4 != (v4 - v4);
FuzzerInjectionPoint(6);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(10);
        v8 && v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
f0(v14, f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v14, v14, f0);
FuzzerInjectionPoint(18);