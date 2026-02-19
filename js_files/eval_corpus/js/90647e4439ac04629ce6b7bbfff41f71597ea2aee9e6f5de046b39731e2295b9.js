
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        [a1](a5, a6) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        return { b: v7 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f8.__proto__ = v7;
FuzzerInjectionPoint(10);
    v7.undefined();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();