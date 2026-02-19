
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a3) {
FuzzerInjectionPoint(4);
            return ("symbol" ^ "symbol") ^ -2.220446049250313e-16;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f0();
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    f0 instanceof constructor;
FuzzerInjectionPoint(12);
    v8.p();
FuzzerInjectionPoint(13);
    return a11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);
f9();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(18);
f9();