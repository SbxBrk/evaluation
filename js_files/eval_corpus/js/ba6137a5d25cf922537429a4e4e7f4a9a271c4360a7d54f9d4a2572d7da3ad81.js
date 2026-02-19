
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
v1[v7] = f2;
FuzzerInjectionPoint(8);
const v10 = constructor(v7, Symbol, constructor, v1, constructor).Intl;
FuzzerInjectionPoint(9);
v10.numberingSystem = f2;
FuzzerInjectionPoint(10);
v10.collation = 1000000000000.0;
FuzzerInjectionPoint(11);
const v11 = v10.Locale;
FuzzerInjectionPoint(12);
try { new v11(v1, v10); } catch (e) {}
FuzzerInjectionPoint(13);