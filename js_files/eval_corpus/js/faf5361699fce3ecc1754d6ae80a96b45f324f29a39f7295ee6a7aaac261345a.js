
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(3);
            0 >> 0;
FuzzerInjectionPoint(4);
            return [15, 108];
FuzzerInjectionPoint(5);
        })();

        i9 % 108;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return 15;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1, f1, f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();