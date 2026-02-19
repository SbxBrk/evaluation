
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    toString(a2, a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            for (const v4 in this) {
FuzzerInjectionPoint(5);
            }
FuzzerInjectionPoint(6);
            super.p();
FuzzerInjectionPoint(7);
        } catch(e6) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a2;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
function f8(a9, a10) {
FuzzerInjectionPoint(13);
    const v11 = { [v7]: a9 };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(16);
v13.find(f8);