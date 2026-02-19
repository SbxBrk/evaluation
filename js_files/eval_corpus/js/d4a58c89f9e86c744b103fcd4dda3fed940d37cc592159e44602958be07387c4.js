
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            4294967296 <= 4294967296;
FuzzerInjectionPoint(4);
            return [0, 4294967296];
FuzzerInjectionPoint(5);
        })();

        i8 % i7;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v15, v15, f0);