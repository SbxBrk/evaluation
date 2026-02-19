
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<a>.)(a{0,1}?)/mvg;
FuzzerInjectionPoint(2);
const v1 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
const v9 = constructor().Intl;
FuzzerInjectionPoint(8);
v9.calendar = v0;
FuzzerInjectionPoint(9);
const v10 = v9.Locale;
FuzzerInjectionPoint(10);
try { new v10(v1, v9); } catch (e) {}
FuzzerInjectionPoint(11);