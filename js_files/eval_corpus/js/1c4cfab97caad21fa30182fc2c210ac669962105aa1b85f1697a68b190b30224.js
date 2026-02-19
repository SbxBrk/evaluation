
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v13 = {

        o(a6, a7) {
FuzzerInjectionPoint(5);
            this.undefined();
FuzzerInjectionPoint(6);
        },

        [a2](a10, a11) {
FuzzerInjectionPoint(8);
            try { v0.filter(a2); } catch (e) {}
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v13.o();
FuzzerInjectionPoint(12);
    try { v13.o(); } catch (e) {}
FuzzerInjectionPoint(13);
    v13.undefined();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();