
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [2.220446049250313e-16];
FuzzerInjectionPoint(3);
    try { v2.reduceRight(v2); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = {

        o(a5, a6) {
FuzzerInjectionPoint(6);
            this(v2);
FuzzerInjectionPoint(7);
            return a6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f0(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v9);