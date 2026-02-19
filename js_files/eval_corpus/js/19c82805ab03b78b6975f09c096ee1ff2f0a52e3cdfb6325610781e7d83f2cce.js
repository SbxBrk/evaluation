
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    set d(a1) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    a4.d;
FuzzerInjectionPoint(7);
    const v9 = {

        d: a6,

        get c() {
FuzzerInjectionPoint(10);
            return a4;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(f3(v2));