
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v3 = { a: f1 };
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = [-5.0];
FuzzerInjectionPoint(7);
    const v5 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(8);
    class C6 {

        [v5];

        p(a8, a9) {
FuzzerInjectionPoint(11);
            v4[4] ^= v5;
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    return v5;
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