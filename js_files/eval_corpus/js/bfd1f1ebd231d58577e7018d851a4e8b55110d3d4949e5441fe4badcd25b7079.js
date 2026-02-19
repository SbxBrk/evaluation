
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = eval(f0);
FuzzerInjectionPoint(3);
    for (let [i16, i17] = (() => {
FuzzerInjectionPoint(4);
            function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
                for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
                }
FuzzerInjectionPoint(7);
                Array().findIndex(f5);
FuzzerInjectionPoint(8);
                return a6;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v13 = f5(f5);
FuzzerInjectionPoint(11);
            v13(f5, v13);
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
            f5();
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        i16;

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();