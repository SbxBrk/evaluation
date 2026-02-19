
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v12 = {

        toString(a8, a9) {
FuzzerInjectionPoint(4);
            return a5;
FuzzerInjectionPoint(5);
        },

        [a3]: a5,

        [3632](a11) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f2(f2, 3632, f2, f2);
FuzzerInjectionPoint(13);
/0s4L/usy;
FuzzerInjectionPoint(14);
for (const v15 in v13) {
FuzzerInjectionPoint(15);
    f2(Map);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
gc();