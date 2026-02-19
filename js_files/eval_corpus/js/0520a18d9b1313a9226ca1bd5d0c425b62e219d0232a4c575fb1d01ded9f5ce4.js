
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        const v10 = {

            [0.0](a8, a9) {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        return v10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v11 = f5();
FuzzerInjectionPoint(10);
    const v12 = { ...v11, 268435456: f5 };
FuzzerInjectionPoint(11);
    a2 ?? a2;

    const v14 = a2 ?? a2;
FuzzerInjectionPoint(13);
    v14 ?? v14;
FuzzerInjectionPoint(14);
    a4 ?? a4;
FuzzerInjectionPoint(15);
    const v20 = {

        [a2](a18, a19) {
FuzzerInjectionPoint(17);
        },

        f: a3,

    };
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(WeakMap);
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();