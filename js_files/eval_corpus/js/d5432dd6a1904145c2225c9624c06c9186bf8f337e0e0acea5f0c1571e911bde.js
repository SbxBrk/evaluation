
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        set f(a2) {
FuzzerInjectionPoint(4);
            f0();
FuzzerInjectionPoint(5);
            %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
            f0();
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
        const v14 = (4.0 / (4096 & a7)) << a7;
FuzzerInjectionPoint(11);
        const t10 = v14 % v14;
FuzzerInjectionPoint(12);
        t10.b = v14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
    return v5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v18 = f0();
FuzzerInjectionPoint(19);
v18.f = v18;