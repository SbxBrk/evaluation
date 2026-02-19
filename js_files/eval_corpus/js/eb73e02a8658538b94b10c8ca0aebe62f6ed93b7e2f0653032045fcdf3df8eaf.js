
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    gc();
FuzzerInjectionPoint(5);
    const v12 = {

        get h() {
FuzzerInjectionPoint(7);
            f0(127, a5);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();