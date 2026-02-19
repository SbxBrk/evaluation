
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    n(a1, a2) {
FuzzerInjectionPoint(3);
        const v7 = new SharedArrayBuffer(9, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
        const v9 = new BigUint64Array(v7);
FuzzerInjectionPoint(5);
        v9[0] = v9;
FuzzerInjectionPoint(6);
        return v9;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v12 = [-865879.4747004735];
FuzzerInjectionPoint(10);
function f13(a14, a15) {
FuzzerInjectionPoint(11);
    v10["n"]();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v12, "valueOf", { enumerable: true, value: f13 });
FuzzerInjectionPoint(14);
(4294967296).toExponential(v12);