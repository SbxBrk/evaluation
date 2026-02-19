
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            f0[0] /= v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
    f4();
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);