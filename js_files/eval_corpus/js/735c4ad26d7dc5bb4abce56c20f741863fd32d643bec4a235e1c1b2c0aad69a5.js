
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = /W/dsgi;
FuzzerInjectionPoint(5);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    a6.flags;
FuzzerInjectionPoint(8);
    a6.flags;
FuzzerInjectionPoint(9);
    const v12 = {

        p(a11) {
FuzzerInjectionPoint(11);
            return a6;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    new F13();
FuzzerInjectionPoint(18);
    return a6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5(v3);
FuzzerInjectionPoint(21);
f5(F0);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(23);
f5(v4);