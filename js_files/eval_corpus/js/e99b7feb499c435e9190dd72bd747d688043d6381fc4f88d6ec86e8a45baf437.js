
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            0 - 0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v8 = 14 < i7;
FuzzerInjectionPoint(8);
            for (const v10 in this) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return v8;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(14);