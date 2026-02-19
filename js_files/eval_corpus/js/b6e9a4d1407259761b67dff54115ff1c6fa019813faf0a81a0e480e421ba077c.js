
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const v11 = {

            [4096](a10) {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        v11.c = 2.0;
FuzzerInjectionPoint(8);
        const v13 = Object.seal(v11);
FuzzerInjectionPoint(9);
        v13.propertyIsEnumerable();
FuzzerInjectionPoint(10);
        v13.c = 1e-15;
FuzzerInjectionPoint(11);
        return a2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
    f5(4096);
FuzzerInjectionPoint(15);
    return f5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();