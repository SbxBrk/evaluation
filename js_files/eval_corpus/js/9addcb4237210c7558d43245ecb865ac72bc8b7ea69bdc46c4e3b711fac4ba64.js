
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v12 = {

        toString(a8, a9) {
FuzzerInjectionPoint(5);
            return a8;
FuzzerInjectionPoint(6);
        },

        [a3]: a5,

        set d(a11) {
FuzzerInjectionPoint(9);
        },

        __proto__: v0,

    };
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
for (const v14 in f2(f2, v0, Map, v0)) {
FuzzerInjectionPoint(15);
    f2(Map);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
gc();