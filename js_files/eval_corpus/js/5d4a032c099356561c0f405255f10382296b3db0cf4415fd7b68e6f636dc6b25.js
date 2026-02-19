
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 2;

    (() => {
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
                let v7 = v6 * v6;
FuzzerInjectionPoint(6);
                v7--;
FuzzerInjectionPoint(7);
                const v9 = v7 >> 1;
FuzzerInjectionPoint(8);
                try { v9(); } catch (e) {}
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return 1;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f5();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
        return i3;
FuzzerInjectionPoint(15);
    })();

    --i3) {
FuzzerInjectionPoint(17);
}