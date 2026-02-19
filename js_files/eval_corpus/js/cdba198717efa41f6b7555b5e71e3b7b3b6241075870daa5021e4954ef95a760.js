
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    3735770665: -663532.7850352083,

    n(a2, a3, a4, a5) {
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
class C7 {

}
FuzzerInjectionPoint(9);
function f8(a9) {
FuzzerInjectionPoint(10);
    const t9 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(11);
    return t9().formatRange(14, 2040);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
C7.toString = f8;
FuzzerInjectionPoint(14);
const v18 = C7.toString;
FuzzerInjectionPoint(15);
const v19 = [-663532.7850352083,-663532.7850352083];
FuzzerInjectionPoint(16);
v19.toJSON = v18;
FuzzerInjectionPoint(17);
JSON.toJSON = v19;
FuzzerInjectionPoint(18);
JSON.parse(JSON.stringify(JSON));