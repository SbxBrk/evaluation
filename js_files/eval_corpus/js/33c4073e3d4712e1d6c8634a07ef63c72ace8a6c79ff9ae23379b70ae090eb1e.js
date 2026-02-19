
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

        14 < i7;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return 14;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v13);