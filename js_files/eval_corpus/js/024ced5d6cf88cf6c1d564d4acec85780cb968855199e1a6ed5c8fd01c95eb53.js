
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,-0.0,-4.0,450.9637398354769,-1.0,0.429340589163543,1000000000.0,-0.0,-1.7976931348623157e+308,-2.0];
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
v9.firstDayOfWeek = v0;
FuzzerInjectionPoint(9);
const v10 = v9.Locale;
FuzzerInjectionPoint(10);
try { new v10(v1, v9); } catch (e) {}
FuzzerInjectionPoint(11);