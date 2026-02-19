
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            0 >>> 0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        i6;

        i5++, i6--) {
FuzzerInjectionPoint(8);
        i6 % i6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
const v15 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v15);