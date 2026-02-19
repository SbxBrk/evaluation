
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 2;

    (() => {
FuzzerInjectionPoint(3);
        function f6() {
FuzzerInjectionPoint(4);
            for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
                let v8 = v7 * 65535;
FuzzerInjectionPoint(6);
                v8--;
FuzzerInjectionPoint(7);
                const v10 = v8 >> 1;
FuzzerInjectionPoint(8);
                try { v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return i4;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f6();
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
        return i4;
FuzzerInjectionPoint(15);
    })();

    --i4) {
FuzzerInjectionPoint(17);
}