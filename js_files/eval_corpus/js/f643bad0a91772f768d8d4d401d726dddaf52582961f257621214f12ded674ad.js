
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v20 = {

    m(a1, a2) {
FuzzerInjectionPoint(3);
        const v3 = [10,877273978,-15412,-3,127,-15147];
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
            const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

                0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

                0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

                0x00,

            ])));
FuzzerInjectionPoint(12);
            const v9 = v8.exports;
FuzzerInjectionPoint(13);
            const v10 = v9.wt0;
FuzzerInjectionPoint(14);
            const v11 = v10.type();
FuzzerInjectionPoint(15);
            v11.initial = v9;
FuzzerInjectionPoint(16);
            const t18 = v10.constructor;
FuzzerInjectionPoint(17);
            new t18(v11);
FuzzerInjectionPoint(18);
            return a5;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(21);
        const v18 = new BigUint64Array(this, a1);
FuzzerInjectionPoint(22);
        try { v18.with(Uint8Array, v3); } catch (e) {}
FuzzerInjectionPoint(23);
        return v18;
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
v20.m();