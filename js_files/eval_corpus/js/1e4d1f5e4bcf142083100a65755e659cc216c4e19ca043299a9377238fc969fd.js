
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            let v4 = 10;
FuzzerInjectionPoint(4);
            v4--;
FuzzerInjectionPoint(5);
            return [9, v4];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v8 = -13 >= i7;
FuzzerInjectionPoint(9);
            for (const v10 in this) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return v8;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(f1);
FuzzerInjectionPoint(18);
f1(-13);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();