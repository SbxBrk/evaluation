
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(1000);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v11 = new Uint32Array(3127);
FuzzerInjectionPoint(6);
    function f13() {
FuzzerInjectionPoint(7);
        return v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    [BigInt64Array,f13,...BigInt64Array] = f13();
FuzzerInjectionPoint(10);
    const v19 = {

        ...v3,

        [f8](a16, a17, a18) {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();