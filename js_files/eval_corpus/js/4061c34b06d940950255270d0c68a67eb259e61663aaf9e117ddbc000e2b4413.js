
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(3);
            10 >>> 10;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v10 = i9 % i9;
FuzzerInjectionPoint(8);
            return (v10 / v10) << 837;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f1(837, 837, 837);
FuzzerInjectionPoint(15);
f1(f1, v17, v17);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();