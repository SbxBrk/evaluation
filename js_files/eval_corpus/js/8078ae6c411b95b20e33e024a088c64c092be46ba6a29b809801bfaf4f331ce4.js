
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const v7 = constructor();
FuzzerInjectionPoint(7);
const v8 = v7.Intl;
FuzzerInjectionPoint(8);
v8.firstDayOfWeek = v7;
FuzzerInjectionPoint(9);
const v9 = v8.Locale;
FuzzerInjectionPoint(10);
try { new v9(v0, v8); } catch (e) {}
FuzzerInjectionPoint(11);