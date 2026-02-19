
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
            let v8 = v7 * 26;
FuzzerInjectionPoint(5);
            v8++;
FuzzerInjectionPoint(6);
            const v10 = v8 >> 1;
FuzzerInjectionPoint(7);
            try { v7(f2, f2, v10); } catch (e) {}
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f2(1, 1, f2);
FuzzerInjectionPoint(16);
const v14 = f2(f2, 1, v13);
FuzzerInjectionPoint(17);
f2(v13, v14, v14);
FuzzerInjectionPoint(18);