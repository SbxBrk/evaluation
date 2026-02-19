
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            const t3 = "p";
FuzzerInjectionPoint(5);
            t3.length ^= v3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);