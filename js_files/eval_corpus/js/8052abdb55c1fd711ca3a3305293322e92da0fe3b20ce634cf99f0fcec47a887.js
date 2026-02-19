
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    valueOf(a2) {
FuzzerInjectionPoint(3);
        const v4 = { 3585055372: "128", ...this };
FuzzerInjectionPoint(4);
        return d8.serializer.serialize(v4);
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v9 = Uint8Array.toString(v8, Uint8Array, Uint8Array, v8);
FuzzerInjectionPoint(8);
try { v9.codePointAt(v8); } catch (e) {}