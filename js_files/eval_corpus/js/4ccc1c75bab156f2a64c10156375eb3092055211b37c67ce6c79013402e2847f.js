
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(3);
            0 >> 0;
FuzzerInjectionPoint(4);
            return [15, 128];
FuzzerInjectionPoint(5);
        })();

        i9 % 128;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
const v16 = f0(v15, v15, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
v16();