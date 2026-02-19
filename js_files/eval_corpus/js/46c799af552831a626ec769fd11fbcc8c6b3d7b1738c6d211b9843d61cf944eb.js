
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
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = [f0,f0,f0,f0];
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f8(a9) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f8();
FuzzerInjectionPoint(14);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
    let v21;
FuzzerInjectionPoint(16);
    try { v21 = a20(); } catch (e) {}
FuzzerInjectionPoint(17);
    const v41 = {

        [a18](a23, a24) {
FuzzerInjectionPoint(19);
        },

        p(a26, a27) {
FuzzerInjectionPoint(21);
            return a19;
FuzzerInjectionPoint(22);
        },

        f: 0,

        [4]: a18,

        d: f7,

        [f7]: f7,

        p(a29, a30) {
FuzzerInjectionPoint(28);
        },

        d: 85,

        ...4,

        b: a19,

        10000: 85,

        10: 1172,

        [v10](a32, a33, a34) {
FuzzerInjectionPoint(35);
        },

        b: v5,

        set h(a36) {
FuzzerInjectionPoint(38);
        },

        [0]: 257,

        [v5]: a20,

        ["object"](a38, a39) {
FuzzerInjectionPoint(42);
        },

        get a() {
FuzzerInjectionPoint(44);
            return 1172;
FuzzerInjectionPoint(45);
        },

        10000: BigInt64Array,

    };
FuzzerInjectionPoint(48);
    const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x15,

        0x04, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x70, 0x60, 0x01,

        0x6F, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x70, 0x60, 0x00, 0x01,

        0x6F, 0x02, 0x59, 0x04, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x30, 0x5F, 0x76, 0x31, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x5F, 0x31, 0x5F, 0x76, 0x38, 0x00, 0x01, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x32, 0x5F, 0x76, 0x30, 0x00, 0x02,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x33, 0x5F, 0x76, 0x37,

        0x00, 0x03, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00,

        0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01,

        0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02,

        0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x01, 0x02, 0x01,

        0x03, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v1: f1,

        import_1_v8: f8,

        import_2_v0: f0,

        import_3_v7: f7,

    } });
FuzzerInjectionPoint(73);
    v43.exports;
FuzzerInjectionPoint(74);
    v41.h = v41;
FuzzerInjectionPoint(75);
    let v45;
FuzzerInjectionPoint(76);
    try { v45 = v41.includes(a19, f7, a20, v21, a19); } catch (e) {}
FuzzerInjectionPoint(77);
    class C46 {

    }
FuzzerInjectionPoint(79);
    C46.length;
FuzzerInjectionPoint(80);
    new C46();
FuzzerInjectionPoint(81);
    function F49() {
FuzzerInjectionPoint(82);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    const v52 = ("b").localeCompare();
FuzzerInjectionPoint(85);
    const v53 = ("b").trimEnd();
FuzzerInjectionPoint(86);
    const v54 = v53.localeCompare(v52, v45);
FuzzerInjectionPoint(87);
    ("b").indexOf(a20);
FuzzerInjectionPoint(88);
    class C56 extends F49 {

    }
FuzzerInjectionPoint(90);
    C56.h = C56;
FuzzerInjectionPoint(91);
    function f57(a58, a59, a60) {
FuzzerInjectionPoint(92);
        const v62 = {

            get e() {
FuzzerInjectionPoint(94);
                return F49;
FuzzerInjectionPoint(95);
            },

        };
FuzzerInjectionPoint(97);
    }
FuzzerInjectionPoint(98);
    f57.caller;
FuzzerInjectionPoint(99);
    function f64() {
FuzzerInjectionPoint(100);
        return C46;
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
    %OptimizeMaglevOnNextCall(f64);
FuzzerInjectionPoint(103);
    function F65(a67, a68) {
FuzzerInjectionPoint(104);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(105);
    }
FuzzerInjectionPoint(106);
    try { F65(v54); } catch (e) {}
FuzzerInjectionPoint(107);
    return v53;
FuzzerInjectionPoint(108);
}
FuzzerInjectionPoint(109);
f17(4, v5, v5);
FuzzerInjectionPoint(110);
f17(BigInt64Array);
FuzzerInjectionPoint(111);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(112);
f17(f1, f7, 85);