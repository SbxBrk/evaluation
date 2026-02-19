
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [2.220446049250313e-16];
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    const v10 = {

        o(a7, a8) {
FuzzerInjectionPoint(7);
            a7 >>> a7;
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v11 = C0 >>> C0;
FuzzerInjectionPoint(12);
    v10.o(v1).o(v11);
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(v1, f2(f2, v1, f2), C0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();