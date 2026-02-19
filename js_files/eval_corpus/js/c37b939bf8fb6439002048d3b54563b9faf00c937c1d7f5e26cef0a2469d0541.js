
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 50; v0++) {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        Math.cos(Math);
FuzzerInjectionPoint(4);
        f1 & f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);