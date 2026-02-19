
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        ..."dxEGB",

        set f(a3) {
FuzzerInjectionPoint(5);
            f0();
FuzzerInjectionPoint(6);
            %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
            f0();
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    const v7 = v6[1];
FuzzerInjectionPoint(11);
    v7.codePointAt(v7);
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = f0();
FuzzerInjectionPoint(15);
v9.f = v9;