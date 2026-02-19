
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(2);
v3.substring(536870888, v3);
FuzzerInjectionPoint(3);
const v11 = {

    valueOf(a6, a7) {
FuzzerInjectionPoint(5);
        gc({});
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
function f12(a13, a14) {
FuzzerInjectionPoint(10);
    const v17 = {

        ...a13,

        get c() {
FuzzerInjectionPoint(13);
            a14 << this;
FuzzerInjectionPoint(14);
            return v11;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v17;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f12(f12(v11));