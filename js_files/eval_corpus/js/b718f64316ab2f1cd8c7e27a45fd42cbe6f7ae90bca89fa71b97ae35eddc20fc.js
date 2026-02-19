
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f7(a8) {
FuzzerInjectionPoint(11);
    return a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v9 = f7();
FuzzerInjectionPoint(14);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(15);
    try { a19(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v40 = {

        [a17](a22, a23) {
FuzzerInjectionPoint(18);
        },

        p(a25, a26) {
FuzzerInjectionPoint(20);
            return f7;
FuzzerInjectionPoint(21);
        },

        f: 0,

        [4]: a17,

        d: f6,

        [f6]: f6,

        p(a28, a29) {
FuzzerInjectionPoint(27);
            return a28;
FuzzerInjectionPoint(28);
        },

        d: 85,

        ...4,

        b: a18,

        10000: 85,

        10: 1172,

        [v9](a31, a32, a33) {
FuzzerInjectionPoint(35);
        },

        set h(a35) {
FuzzerInjectionPoint(37);
        },

        [0]: 257,

        [f0]: a19,

        ["object"](a37, a38) {
FuzzerInjectionPoint(41);
        },

        get a() {
FuzzerInjectionPoint(43);
            return this;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    const v42 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x11,

        0x03, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x01,

        0x6F, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x02, 0x59, 0x04,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31,

        0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

        0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F,

        0x76, 0x37, 0x00, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x32, 0x5F, 0x76, 0x30, 0x00, 0x02, 0x07, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x5F, 0x33, 0x5F, 0x76, 0x36, 0x00, 0x02, 0x03, 0x01,

        0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74, 0x30,

        0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B,

        0x00, 0x05, 0x00, 0x01, 0x02, 0x01, 0x03, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v1: f1,

        import_1_v7: f7,

        import_2_v0: f0,

        import_3_v6: f6,

    } });
FuzzerInjectionPoint(70);
    try { v40.includes(); } catch (e) {}
FuzzerInjectionPoint(71);
    class C44 {

    }
FuzzerInjectionPoint(73);
    function F45() {
FuzzerInjectionPoint(74);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    ("b").localeCompare(a19, "object");
FuzzerInjectionPoint(77);
    ("b").trimEnd().localeCompare();
FuzzerInjectionPoint(78);
    class C51 extends F45 {

    }
FuzzerInjectionPoint(80);
    C51.h = C51;
FuzzerInjectionPoint(81);
    function f52(a53, a54, a55) {
FuzzerInjectionPoint(82);
        return a55;
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    f52.caller;
FuzzerInjectionPoint(85);
    function f57() {
FuzzerInjectionPoint(86);
    }
FuzzerInjectionPoint(87);
    %OptimizeMaglevOnNextCall(f57);
FuzzerInjectionPoint(88);
    function F58(a60, a61) {
FuzzerInjectionPoint(89);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    try { F58(f6, f6); } catch (e) {}
FuzzerInjectionPoint(92);
    return v9;
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
f16();
FuzzerInjectionPoint(95);
f16(BigInt64Array);
FuzzerInjectionPoint(96);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(97);
f16(f0, 1172, "object");