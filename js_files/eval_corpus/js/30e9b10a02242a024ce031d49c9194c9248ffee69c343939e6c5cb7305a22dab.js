
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor);
FuzzerInjectionPoint(2);
const v4 = v2.Intl.Segmenter;
FuzzerInjectionPoint(3);
const v5 = new v4(constructor);
FuzzerInjectionPoint(4);
v5.apply = v2;
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    a9.apply = v5;
FuzzerInjectionPoint(7);
    try { a9.apply(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(v5, v4, BigUint64Array);
FuzzerInjectionPoint(11);
f6(v2, v4, v5);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(v5, v5, v5);
FuzzerInjectionPoint(14);