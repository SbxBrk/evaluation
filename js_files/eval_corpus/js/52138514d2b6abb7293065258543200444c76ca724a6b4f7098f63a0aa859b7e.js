
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            constructor["NEGATIVE_INFINITY" + v5] = v5;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = f1(f1, f1(f1, f0));
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);