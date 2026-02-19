
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            let v4 = v3 * 8;
FuzzerInjectionPoint(5);
            const v5 = v4++;
FuzzerInjectionPoint(6);
            const v6 = v3 % v4;
FuzzerInjectionPoint(7);
            try { v6(f2, v5, 8, v6); } catch (e) {}
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);