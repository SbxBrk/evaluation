
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v9 = (i7 % i7) / i6;
FuzzerInjectionPoint(5);
            v9 - v9;
FuzzerInjectionPoint(6);
            return v9;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0();
FuzzerInjectionPoint(13);
const v16 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v15, v16, v15);