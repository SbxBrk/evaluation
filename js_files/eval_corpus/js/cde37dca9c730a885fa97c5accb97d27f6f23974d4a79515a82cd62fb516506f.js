
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    p(a2) {
FuzzerInjectionPoint(3);
        -811885042 + a2;
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v4.p(22048n);
FuzzerInjectionPoint(10);
    } catch(e11) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(f5(v4, f5, -811885042), v4, -811885042);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();