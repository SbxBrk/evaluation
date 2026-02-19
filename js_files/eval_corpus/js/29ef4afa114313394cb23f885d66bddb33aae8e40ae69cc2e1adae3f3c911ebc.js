
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    return C3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f4(a5, a6) {
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(11);
v0[v8] = f4;
FuzzerInjectionPoint(12);
constructor[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(13);
const v12 = constructor(v8).Intl;
FuzzerInjectionPoint(14);
v12.numberingSystem = constructor;
FuzzerInjectionPoint(15);
const v13 = v12.Locale;
FuzzerInjectionPoint(16);
try { new v13(v0, v12); } catch (e) {}