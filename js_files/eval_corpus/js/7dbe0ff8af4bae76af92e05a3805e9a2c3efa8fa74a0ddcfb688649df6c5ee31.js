
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    a3 ?? a3;
FuzzerInjectionPoint(5);
    a1 ?? a1;
FuzzerInjectionPoint(6);
    const v11 = {

        [a1](a9, a10) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    const v12 = v11.constructor;
FuzzerInjectionPoint(11);
    new v12(a3);
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0, f0, f0);