
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            -1223267581 ^ -1223267581;
FuzzerInjectionPoint(4);
            return [0, -1223267581];
FuzzerInjectionPoint(5);
        })();

        i7--, (i8 % i7) / i7;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v16 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(v16, f0, v16);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();