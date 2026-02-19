
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        ["toString"]: "toString",

        valueOf(a3, a4) {
FuzzerInjectionPoint(5);
            const v6 = new SharedArrayBuffer(a3);
FuzzerInjectionPoint(6);
            new DataView(v6, Int32Array, DataView);
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0();
FuzzerInjectionPoint(12);
const v12 = { [v11]: f0 };