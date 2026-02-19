
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1349);
FuzzerInjectionPoint(2);
const v8 = {

    valueOf(a4, a5) {
FuzzerInjectionPoint(4);
        return gc(a5);
FuzzerInjectionPoint(5);
    },

    ...v2,

};
FuzzerInjectionPoint(8);
function f9(a10, a11) {
FuzzerInjectionPoint(9);
    const v14 = {

        ...a10,

        get c() {
FuzzerInjectionPoint(12);
            let v12 = this;
FuzzerInjectionPoint(13);
            v12--;
FuzzerInjectionPoint(14);
            return a11;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f9(f9(v8));