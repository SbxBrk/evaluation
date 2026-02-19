
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v7 = constructor(C0, f1, constructor, C0, f1).Intl;
FuzzerInjectionPoint(5);
    const v8 = v7.NumberFormat;
FuzzerInjectionPoint(6);
    return v8(C0, v7, v8).formatRange(14, 2040);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C0.toString = f1;
FuzzerInjectionPoint(9);
const v11 = C0.toString;
FuzzerInjectionPoint(10);
const v12 = [C0,C0,C0];
FuzzerInjectionPoint(11);
v12.toJSON = v11;
FuzzerInjectionPoint(12);
JSON.toJSON = v12;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));