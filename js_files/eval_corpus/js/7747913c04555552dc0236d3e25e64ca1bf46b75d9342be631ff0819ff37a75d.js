
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v4 = t0();
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    v7.o = v4;
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v7.o(constructor, v4, constructor);
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5(f5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);