
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        get c() {
FuzzerInjectionPoint(4);
            new BigInt64Array(268435439);
FuzzerInjectionPoint(5);
            const v6 = new Int32Array();
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0();
FuzzerInjectionPoint(12);
const v9 = { g: v8 };
FuzzerInjectionPoint(13);
d8.serializer.serialize(v9);