
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { __proto__: arguments };
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        eval();
FuzzerInjectionPoint(5);
        for (let [i9, i10] = (() => {
FuzzerInjectionPoint(6);
                0 >>> 0;
FuzzerInjectionPoint(7);
                return [0, 10];
FuzzerInjectionPoint(8);
            })();

            i9;

            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();