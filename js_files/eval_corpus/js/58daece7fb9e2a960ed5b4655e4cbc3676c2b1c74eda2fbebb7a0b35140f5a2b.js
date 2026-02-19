
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        105: a1,

        p(a4) {
FuzzerInjectionPoint(5);
            super.d ||= a4;
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v5[105];
FuzzerInjectionPoint(10);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        this.f = v5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();