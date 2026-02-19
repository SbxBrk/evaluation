
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            let v7 = v6 * 9;
FuzzerInjectionPoint(5);
            v7++;
FuzzerInjectionPoint(6);
            const v9 = v6 % v7;
FuzzerInjectionPoint(7);
            try { v9(v6, v9, v7, v9); } catch (e) {}
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f5();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v12 = f1(9, f1, f1);
FuzzerInjectionPoint(16);
const v13 = f1();
FuzzerInjectionPoint(17);
f1(v12, v13, v13);
FuzzerInjectionPoint(18);