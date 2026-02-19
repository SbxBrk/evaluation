
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(2);
const v4 = new v3(constructor, v3, v3, constructor);
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = { ...v4 };
FuzzerInjectionPoint(5);
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5(v4, v4);
FuzzerInjectionPoint(8);
const v10 = f5();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(10);
f5(v10, constructor);
FuzzerInjectionPoint(11);