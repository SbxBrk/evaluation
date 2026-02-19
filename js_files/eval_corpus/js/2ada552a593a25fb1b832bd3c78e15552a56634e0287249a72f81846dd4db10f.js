
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a||bc/udsgi;
FuzzerInjectionPoint(2);
const v1 = [110383.34676712635,2.2250738585072014e-308,4.0];
FuzzerInjectionPoint(3);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v15 = {

        [undefined](a11, a12, a13) {
FuzzerInjectionPoint(7);
            a13[2];
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v15.undefined(v0, a7, v1);
FuzzerInjectionPoint(11);
    return v15.undefined(a7, v1, v1);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();