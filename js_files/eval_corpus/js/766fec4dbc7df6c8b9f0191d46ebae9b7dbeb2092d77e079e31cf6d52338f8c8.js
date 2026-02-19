
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[\111]/dsiy;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        return a6 ^ a6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = f5(a3);
FuzzerInjectionPoint(7);
    const v11 = f5();
FuzzerInjectionPoint(8);
    const v15 = {

        o(a13, a14) {
FuzzerInjectionPoint(10);
            return v0;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v15.o(v10, v11);
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f1(), v0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();