
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v4 = new Int8Array(13215299);
FuzzerInjectionPoint(3);
const v14 = {

    m(a6, a7) {
FuzzerInjectionPoint(5);
        async function* f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
            return Int8Array;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f8(a6, gc, a7, v4);
FuzzerInjectionPoint(9);
        return Int8Array;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v14.m(v4, Int8Array, Int8Array, gc);