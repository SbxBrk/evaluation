
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            const v8 = (v6 * v6) >> 1;
FuzzerInjectionPoint(5);
            try { v8(f1, f1, v8); } catch (e) {}
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f1(f1, 1, 1);
FuzzerInjectionPoint(14);
f1(v11, 1, v11);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);