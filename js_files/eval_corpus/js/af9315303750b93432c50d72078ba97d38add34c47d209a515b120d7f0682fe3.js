
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = 887817.6743419173 ^ a1;
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            const v8 = v7 - v7;
FuzzerInjectionPoint(6);
            v7 != (v8 << v8);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f6();
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    f6();
FuzzerInjectionPoint(13);
    const v14 = { e: v5 };
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(f0, v15, v15);
FuzzerInjectionPoint(20);