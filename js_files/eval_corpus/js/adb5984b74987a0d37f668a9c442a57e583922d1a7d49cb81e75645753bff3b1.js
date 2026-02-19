
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            new Int16Array(Int16Array, i4 % i4);
FuzzerInjectionPoint(5);
            i4--;
FuzzerInjectionPoint(6);
            return i5;
FuzzerInjectionPoint(7);
        })();

        i5--) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0(f0);
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v15);