
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = /(ab)/mudgiy;
FuzzerInjectionPoint(5);
for (let v8 = 0; v8 < 10; v8++) {
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        const v19 = {

            toString(a11, a12, a13, a14) {
FuzzerInjectionPoint(9);
                v6(F1, 1151301023, v8);
FuzzerInjectionPoint(10);
            },

            set d(a18) {
FuzzerInjectionPoint(12);
            },

        };
FuzzerInjectionPoint(14);
        try { v19.toString(); } catch (e) {}
FuzzerInjectionPoint(15);
        typeof c === "boolean";
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}