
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

        (() => {
FuzzerInjectionPoint(7);
            const v8 = -4 + i6;
FuzzerInjectionPoint(8);
            v8 < v8;
FuzzerInjectionPoint(9);
            return i6;
FuzzerInjectionPoint(10);
        })();

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return -4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(9223372036854775807);
FuzzerInjectionPoint(16);
const v15 = f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v15);