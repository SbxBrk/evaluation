
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
            const v9 = (v7 * 26) >> 1;
FuzzerInjectionPoint(5);
            try { v7(f2, f2, v9); } catch (e) {}
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v11 = f6();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
f2(v12, 26, v12);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);