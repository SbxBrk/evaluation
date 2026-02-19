
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2 >>> -16;
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            return f5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = (a2 << -16) | v3;
FuzzerInjectionPoint(9);
    v10 * v10;
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);