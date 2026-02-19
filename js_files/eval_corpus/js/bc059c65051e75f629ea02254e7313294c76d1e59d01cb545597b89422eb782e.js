
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        Math.floor(Math);
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);