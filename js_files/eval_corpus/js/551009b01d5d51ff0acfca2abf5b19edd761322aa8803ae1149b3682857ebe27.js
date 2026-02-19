
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        o(a2, a3) {
FuzzerInjectionPoint(4);
            let [] = a2;
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v4.o();
FuzzerInjectionPoint(10);
    } catch(e6) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();