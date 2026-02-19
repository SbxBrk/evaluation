
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    set g(a2) {
FuzzerInjectionPoint(3);
    },

    d: -256,

};
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    v3.d += -2057996642;
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f5(-256);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5(v7);