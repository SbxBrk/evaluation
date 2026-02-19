
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, Symbol.toPrimitive, { configurable: true, value: f1 });
FuzzerInjectionPoint(6);
const v7 = constructor().Intl;
FuzzerInjectionPoint(7);
v7.language = ("fP0Ja").__proto__;
FuzzerInjectionPoint(8);
const v10 = v7.Locale;
FuzzerInjectionPoint(9);
try { new v10(v0, v7); } catch (e) {}
FuzzerInjectionPoint(10);