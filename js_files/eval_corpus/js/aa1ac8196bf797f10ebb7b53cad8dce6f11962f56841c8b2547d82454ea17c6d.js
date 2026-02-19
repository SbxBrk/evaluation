
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 1000000000000.0;
FuzzerInjectionPoint(3);
    const v5 = v4--;
FuzzerInjectionPoint(4);
    let v6 = -1000000.0;
FuzzerInjectionPoint(5);
    const v7 = v6++;
FuzzerInjectionPoint(6);
    function f8(a9) {
FuzzerInjectionPoint(7);
        const v11 = v6 + v4;
FuzzerInjectionPoint(8);
        (v6 % 1073741824) + v11;
FuzzerInjectionPoint(9);
        return v11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8(v7);
FuzzerInjectionPoint(12);
    return v5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0, v15, v16);
FuzzerInjectionPoint(18);