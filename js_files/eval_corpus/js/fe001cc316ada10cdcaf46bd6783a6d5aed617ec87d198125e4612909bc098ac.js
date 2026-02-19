
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
1000.0 === 1000.0;
FuzzerInjectionPoint(2);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
new Float32Array(3);
FuzzerInjectionPoint(4);
new Int8Array(14);
FuzzerInjectionPoint(5);
function f16() {
FuzzerInjectionPoint(6);
    function f17() {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

        0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x5F, 0x30, 0x5F, 0x76, 0x31, 0x38, 0x00, 0x00, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x37, 0x00,

        0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x06, 0x01, 0x05, 0x01, 0xD0, 0xC0, 0x0F, 0x06, 0x01,

        0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

        0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05,

        0x00, 0x00, 0x01, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v18: f18,

        import_1_v17: f17,

    } });
FuzzerInjectionPoint(28);
    -(-1e-15);
FuzzerInjectionPoint(29);
    const v39 = {

        h: 83.05891337575599,

        m(a30, a31) {
FuzzerInjectionPoint(32);
            a31 ?? a31;
FuzzerInjectionPoint(33);
            const v33 = this[83.05891337575599];
FuzzerInjectionPoint(34);
            v33 ?? v33;
FuzzerInjectionPoint(35);
            const v36 = a31 === "boolean";
FuzzerInjectionPoint(36);
            v36 && v36;
FuzzerInjectionPoint(37);
            try {
FuzzerInjectionPoint(38);
            } catch(e38) {
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            return f16;
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    v39.m(-1e-15).arguments;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f16();
FuzzerInjectionPoint(46);
class C44 extends WeakSet {

}