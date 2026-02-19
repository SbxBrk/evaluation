
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C12 {

    static #valueOf(a14) {
FuzzerInjectionPoint(3);
        eval();
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v52 = {

    m(a38, a39) {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            new ArrayBuffer(11, { maxByteLength: 9007199254740991 });
FuzzerInjectionPoint(10);
        } catch(e49) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return Math;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v52.m(v52, -65537n, undefined, -1024, v52);