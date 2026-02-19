
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [2.220446049250313e-16];
FuzzerInjectionPoint(3);
    try { v2.reduceRight(v2); } catch (e) {}
FuzzerInjectionPoint(4);
    const v11 = {

        o(a5, a6) {
FuzzerInjectionPoint(6);
            this(v2);
FuzzerInjectionPoint(7);
        },

        get f() {
FuzzerInjectionPoint(9);
        },

        valueOf(a10) {
FuzzerInjectionPoint(11);
            return f0;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();