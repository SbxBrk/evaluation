
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.2250738585072014e-308;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    const v9 = a7 ?? a7;
FuzzerInjectionPoint(8);
    v9 ?? v9;
FuzzerInjectionPoint(9);
    const v13 = {

        d: v0,

        set e(a12) {
FuzzerInjectionPoint(12);
            super[F2] = a7;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(20);
f6(v0, f6);