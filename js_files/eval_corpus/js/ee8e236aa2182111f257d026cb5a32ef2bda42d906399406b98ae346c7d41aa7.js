
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
            let v8 = 2 * v7;
FuzzerInjectionPoint(5);
            v8--;
FuzzerInjectionPoint(6);
            const v10 = v8 >> 1;
FuzzerInjectionPoint(7);
            try { v10(v10); } catch (e) {}
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return 2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(1, 1, f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);