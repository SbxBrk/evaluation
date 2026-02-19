
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        set g(a3) {
FuzzerInjectionPoint(4);
        },

        d: -256,

    };
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = f0();
FuzzerInjectionPoint(10);
const v6 = f0();
FuzzerInjectionPoint(11);
function f8(a9) {
FuzzerInjectionPoint(12);
    v6.d += -2057996642;
FuzzerInjectionPoint(13);
    v5.g;
FuzzerInjectionPoint(14);
    function f11(a12, a13) {
FuzzerInjectionPoint(15);
        return a9.bind();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f11;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8(-2057996642);
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();