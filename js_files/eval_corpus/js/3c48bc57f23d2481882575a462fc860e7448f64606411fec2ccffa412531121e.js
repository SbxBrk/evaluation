
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
for (let v6 = 0; v6 < 32; v6++) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f7?.constructor;
FuzzerInjectionPoint(8);
let v10;
FuzzerInjectionPoint(9);
try { v10 = new v9(); } catch (e) {}
FuzzerInjectionPoint(10);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f16() {
FuzzerInjectionPoint(13);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x04, 0x6F, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60,

        0x01, 0x6F, 0x01, 0x6F, 0x02, 0x2E, 0x02, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31, 0x31, 0x00, 0x00,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x37,

        0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00,

        0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01,

        0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02,

        0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x01, 0x00,

        0x01, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v11: f11,

        import_1_v7: f7,

    } });
FuzzerInjectionPoint(31);
    v10 = v18.exports instanceof f16;
FuzzerInjectionPoint(32);
    function f21(a22) {
FuzzerInjectionPoint(33);
        const v23 = {};
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    function F24(a26, a27, a28, a29) {
FuzzerInjectionPoint(36);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f16();
FuzzerInjectionPoint(42);
f16();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(44);
f16();