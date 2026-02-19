
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.Segmenter;
FuzzerInjectionPoint(4);
const v4 = new v3(v2, constructor, constructor, constructor);
FuzzerInjectionPoint(5);
const v5 = v4.constructor;
FuzzerInjectionPoint(6);
const v6 = new v5(v2, v5);
FuzzerInjectionPoint(7);
const v7 = v6.segment(v3);
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    a11.apply = v7;
FuzzerInjectionPoint(10);
    try { a11.apply(); } catch (e) {}
FuzzerInjectionPoint(11);
    return constructor;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8(v5, v3, v4);
FuzzerInjectionPoint(14);
f8(v1, v3, v4);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8(v7, v6, v4);
FuzzerInjectionPoint(17);