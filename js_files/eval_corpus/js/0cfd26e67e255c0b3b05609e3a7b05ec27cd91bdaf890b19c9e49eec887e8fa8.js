
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v11 = {

        ...f4,

        get f() {
FuzzerInjectionPoint(5);
            return 129;
FuzzerInjectionPoint(6);
        },

        b: a5,

        h: a6,

        set c(a10) {
FuzzerInjectionPoint(10);
        },

        e: 10,

        a: Int8Array,

        ...a5,

    };
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
f4(f4(BigInt64Array, 129));