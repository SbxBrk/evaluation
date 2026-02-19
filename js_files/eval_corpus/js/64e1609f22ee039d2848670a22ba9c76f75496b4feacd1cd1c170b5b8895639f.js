
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v3 = v1.Intl.Segmenter;
FuzzerInjectionPoint(3);
const v4 = new v3(v3, v1);
FuzzerInjectionPoint(4);
const v5 = v4.constructor;
FuzzerInjectionPoint(5);
const v6 = new v5();
FuzzerInjectionPoint(6);
const v7 = v6.segment();
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    try { a11.apply(v7); } catch (e) {}
FuzzerInjectionPoint(9);
    return a9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8(v5, v3, v4);
FuzzerInjectionPoint(12);
f8(v1, v3, v4);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(14);
f8(v7, v6, v4);
FuzzerInjectionPoint(15);