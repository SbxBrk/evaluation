
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v8 = {};
FuzzerInjectionPoint(4);
        v8.c = 2.0;
FuzzerInjectionPoint(5);
        const v10 = Object.seal(v8);
FuzzerInjectionPoint(6);
        v10.propertyIsEnumerable();
FuzzerInjectionPoint(7);
        v10.c = 1e-15;
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f0();
FuzzerInjectionPoint(15);
f0(v13, v13, f0);
FuzzerInjectionPoint(16);