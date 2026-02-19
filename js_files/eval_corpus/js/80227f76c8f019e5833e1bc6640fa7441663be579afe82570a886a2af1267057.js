
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 0, i7 = 4294967296;

        (() => {
FuzzerInjectionPoint(4);
            const v8 = i7 % i7;
FuzzerInjectionPoint(5);
            return v8 - v8;
FuzzerInjectionPoint(6);
        })();

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = f0();
FuzzerInjectionPoint(12);
const v15 = f0(f0, f0, v14);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v14, f0, v15);