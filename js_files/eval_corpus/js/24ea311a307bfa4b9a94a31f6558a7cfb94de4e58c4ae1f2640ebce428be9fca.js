
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            0 >> 0;
FuzzerInjectionPoint(4);
            return [0, a2];
FuzzerInjectionPoint(5);
        })();

        -4 + i6, i6;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return 9223372036854775807;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(9223372036854775807);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(9223372036854775807);