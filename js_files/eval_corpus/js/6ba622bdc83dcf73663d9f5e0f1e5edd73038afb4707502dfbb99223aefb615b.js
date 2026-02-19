
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-307565.9408041502,3.890766182572154,-1000000000.0,1.7976931348623157e+308,4.0,-2.0,-2.3884351170288414e+307];
FuzzerInjectionPoint(2);
const v1 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
v1[v6] = f2;
FuzzerInjectionPoint(8);
const v9 = constructor(v6, v6, constructor, v6).Intl;
FuzzerInjectionPoint(9);
v9.collation = v0;
FuzzerInjectionPoint(10);
const v10 = v9.Locale;
FuzzerInjectionPoint(11);
try { new v10(v1, v9); } catch (e) {}
FuzzerInjectionPoint(12);