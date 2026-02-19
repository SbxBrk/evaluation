
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(10);
            return v5;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(13);
        const v9 = constructor(Array, a2, constructor, constructor, a1);
FuzzerInjectionPoint(14);
        try { v9.read(constructor, Array); } catch (e) {}
FuzzerInjectionPoint(15);
        return Array;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v11.p();