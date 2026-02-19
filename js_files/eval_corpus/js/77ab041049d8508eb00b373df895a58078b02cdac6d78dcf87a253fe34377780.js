
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3936);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v11 = {

        ...a6,

        get f() {
FuzzerInjectionPoint(6);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(7);
            return v2;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(-15n, f4());