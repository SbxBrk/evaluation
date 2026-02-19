
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 >>> a1;
FuzzerInjectionPoint(3);
    a1 / a1;
FuzzerInjectionPoint(4);
    const v9 = {

        [a1](a7, a8) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0();
FuzzerInjectionPoint(11);
f0(v10, v10, v10);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();