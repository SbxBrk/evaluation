
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor();
FuzzerInjectionPoint(2);
const v5 = v4.Intl;
FuzzerInjectionPoint(3);
const t2 = v5.ListFormat;
FuzzerInjectionPoint(4);
const v7 = new t2();
FuzzerInjectionPoint(5);
Object.defineProperty(constructor, "apply", { enumerable: true, value: v7 });
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    try { a11.apply(); } catch (e) {}
FuzzerInjectionPoint(8);
    return a10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8(BigInt64Array, undefined, Int16Array);
FuzzerInjectionPoint(11);
f8(v4, v5, constructor);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);