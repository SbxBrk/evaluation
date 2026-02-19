
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            let v7 = v6 * 2;
FuzzerInjectionPoint(5);
            v7++;
FuzzerInjectionPoint(6);
            a4 % v7;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(2, 2, f1(f1, f1, f1));
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);