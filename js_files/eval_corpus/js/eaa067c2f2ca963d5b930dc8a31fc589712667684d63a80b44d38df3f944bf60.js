
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v12 = {

        m(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
            super.h;
FuzzerInjectionPoint(5);
            super.a;
FuzzerInjectionPoint(6);
            return a3;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f13(a14, a15) {
FuzzerInjectionPoint(12);
    return f0.call(f13, f13, f0, a15).m(f13, f13);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f13();
FuzzerInjectionPoint(15);
f13();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(17);
f13();