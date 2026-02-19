
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        p(a4) {
FuzzerInjectionPoint(4);
            super.d ||= a4;
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v11 = new F6(f0, a1, a1);
FuzzerInjectionPoint(12);
    v11.c = F6;
FuzzerInjectionPoint(13);
    v11.c = v11;
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = f0();
FuzzerInjectionPoint(17);
f0(v12, v12);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();