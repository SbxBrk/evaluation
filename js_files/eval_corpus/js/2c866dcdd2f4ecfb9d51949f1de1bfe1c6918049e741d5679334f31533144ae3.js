
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(2405);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v11 = {

        ...a6,

        get f() {
FuzzerInjectionPoint(6);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.toJSON = v2;
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(-15n, f4());