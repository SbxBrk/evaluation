
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const t1 = v2.Segmenter;
FuzzerInjectionPoint(3);
const v4 = new t1();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v7 = { [10n]: v4 };
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);