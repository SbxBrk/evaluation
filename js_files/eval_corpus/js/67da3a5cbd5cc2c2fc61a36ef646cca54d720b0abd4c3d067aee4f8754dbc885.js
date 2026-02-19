
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { maxByteLength: 4096 };
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const t4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(6);
    return t4().formatRange(14, 2040);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C2.toString = f3;
FuzzerInjectionPoint(9);
const v13 = C2.toString;
FuzzerInjectionPoint(10);
const v14 = [v13,v13];
FuzzerInjectionPoint(11);
v14.toJSON = v13;
FuzzerInjectionPoint(12);
JSON.toJSON = v14;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));