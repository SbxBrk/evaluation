
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v5 = new F0();
FuzzerInjectionPoint(6);
    const v13 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

        [v5](a10, a11, a12) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(f2, f2(f2, f2));
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();