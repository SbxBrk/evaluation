
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [14,1073741825,731263009,-2,552801201,9007199254740990];
FuzzerInjectionPoint(2);
const v1 = [1,33318,0];
FuzzerInjectionPoint(3);
const v2 = [183777693,1,-1409863726,-9,2147483647,7039,287323664,858788421];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f6.toString(); } catch (e) {}
FuzzerInjectionPoint(9);
    ({}).a;
FuzzerInjectionPoint(10);
    const v32 = {

        e: a5,

        __proto__: v1,

        [a4]: a4,

        set h(a11) {
FuzzerInjectionPoint(15);
            g = f3;
FuzzerInjectionPoint(16);
            Math.round();
FuzzerInjectionPoint(17);
            v1["toSpliced"](a4, a5);
FuzzerInjectionPoint(18);
            const v20 = [2050773698,-4294967296,6,3,-716370108,-9007199254740992];
FuzzerInjectionPoint(19);
            try { new a4(); } catch (e) {}
FuzzerInjectionPoint(20);
            v1.length;
FuzzerInjectionPoint(21);
            try {
FuzzerInjectionPoint(22);
                super.p();
FuzzerInjectionPoint(23);
            } catch(e24) {
FuzzerInjectionPoint(24);
                super.setFloat64(this, v20[117]);
FuzzerInjectionPoint(25);
                const t9 = e24.constructor;
FuzzerInjectionPoint(26);
                t9();
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            for (let v29 = 0; v29 < 32; v29++) {
FuzzerInjectionPoint(29);
                const t14 = "toSpliced";
FuzzerInjectionPoint(30);
                t14["p" + v29] = v29;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
        },

        h: v1,

    };
FuzzerInjectionPoint(35);
    return v32;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { f3(v0, v2); } catch (e) {}
FuzzerInjectionPoint(38);
const v34 = f3(f3, v2);
FuzzerInjectionPoint(39);
const v35 = f3(v34, v2);
FuzzerInjectionPoint(40);
function f40() {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
function F41(a43, a44, a45) {
FuzzerInjectionPoint(43);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
class C47 {

    set h(a49) {
FuzzerInjectionPoint(47);
        f3(v34, "K9h2m");
FuzzerInjectionPoint(48);
        %PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(49);
        f3(v34, "K9h2m");
FuzzerInjectionPoint(50);
        f3(v34, "K9h2m");
FuzzerInjectionPoint(51);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(52);
        f3(v34, "K9h2m");
FuzzerInjectionPoint(53);
        const v57 = -7 + 16;
FuzzerInjectionPoint(54);
        Math.sin(-7);
FuzzerInjectionPoint(55);
        Math.expm1(16);
FuzzerInjectionPoint(56);
        ~a49;
FuzzerInjectionPoint(57);
        Math.floor(v57);
FuzzerInjectionPoint(58);
    }

    static toString(a63, a64, a65, a66) {
FuzzerInjectionPoint(60);
        for (const v68 in BigUint64Array) {
FuzzerInjectionPoint(61);
        }
FuzzerInjectionPoint(62);
    }

    o(a70, a71, a72, a73) {
FuzzerInjectionPoint(64);
        try { a70.m(a70, -5.0, v34, a71, "n"); } catch (e) {}
FuzzerInjectionPoint(65);
        return v0;
FuzzerInjectionPoint(66);
    }

    valueOf(a76, a77, a78, a79) {
FuzzerInjectionPoint(68);
        let v80 = WebAssembly.JSTag;
FuzzerInjectionPoint(69);
        let v81 = new WebAssembly.Tag({parameters: ["i64", "i32", "i64", "f64", "i64", "i64"]});
FuzzerInjectionPoint(70);
        const v130 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x27,

            0x05, 0x60, 0x00, 0x00, 0x60, 0x06, 0x7E, 0x7F, 0x7E, 0x7C,

            0x7E, 0x7E, 0x00, 0x60, 0x08, 0x7D, 0x7D, 0x7F, 0x7D, 0x7C,

            0x7F, 0x7D, 0x7E, 0x00, 0x60, 0x01, 0x7E, 0x00, 0x60, 0x07,

            0x7D, 0x7C, 0x7C, 0x7C, 0x7C, 0x7D, 0x7F, 0x01, 0x7C, 0x02,

            0x19, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

            0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

            0x76, 0x38, 0x31, 0x04, 0x00, 0x01, 0x03, 0x02, 0x01, 0x04,

            0x04, 0x01, 0x00, 0x05, 0x03, 0x01, 0x04, 0x04, 0x0D, 0x05,

            0x02, 0x00, 0x02, 0x00, 0x03, 0x06, 0x01, 0x00, 0x07, 0x06,

            0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0xBE, 0x01, 0x01, 0xBB, 0x01, 0x1E, 0x01, 0x7D, 0x01, 0x7E,

            0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7F,

            0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7F,

            0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7D,

            0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7E, 0x01, 0x7F,

            0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7E,

            0x01, 0x7F, 0x01, 0x7E, 0x01, 0x7E, 0x43, 0x00, 0x00, 0xC0,

            0x7F, 0x21, 0x07, 0x42, 0x80, 0x20, 0x21, 0x08, 0x44, 0xDE,

            0x58, 0x80, 0x9E, 0x22, 0x54, 0x1C, 0xC1, 0x21, 0x09, 0x43,

            0x00, 0x00, 0xC0, 0x7F, 0x21, 0x0A, 0x43, 0x00, 0x00, 0x80,

            0xFF, 0x21, 0x0B, 0x43, 0x35, 0x26, 0x22, 0x44, 0x21, 0x0C,

            0x41, 0xE8, 0xFF, 0xFF, 0xFF, 0x01, 0x21, 0x0D, 0x41, 0x80,

            0x80, 0x80, 0x80, 0x78, 0x21, 0x0E, 0x06, 0x00, 0x20, 0x0E,

            0x67, 0x21, 0x0F, 0x07, 0x01, 0x21, 0x10, 0x21, 0x11, 0x21,

            0x12, 0x21, 0x13, 0x21, 0x14, 0x21, 0x15, 0x21, 0x16, 0x21,

            0x17, 0x07, 0x00, 0x21, 0x18, 0x21, 0x19, 0x21, 0x1A, 0x21,

            0x1B, 0x21, 0x1C, 0x21, 0x1D, 0x07, 0x00, 0x21, 0x1E, 0x21,

            0x1F, 0x21, 0x20, 0x21, 0x21, 0x21, 0x22, 0x21, 0x23, 0x42,

            0x0A, 0x21, 0x24, 0x20, 0x24, 0x20, 0x0E, 0x3A, 0x00, 0x0A,

            0x0B, 0x0B,

        ])),

        { imports: {

            import_0_v81: v81,

        } });
FuzzerInjectionPoint(106);
    }

}
FuzzerInjectionPoint(108);
const v131 = new C47();
FuzzerInjectionPoint(109);
try { v131.valueOf(v0, v35, v0, v131); } catch (e) {}
FuzzerInjectionPoint(110);
const v134 = /abc?/musg;
FuzzerInjectionPoint(111);
const v135 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(112);
v135.g = v135;
FuzzerInjectionPoint(113);
function f136(a137, a138) {
FuzzerInjectionPoint(114);
    a137.h = a137;
FuzzerInjectionPoint(115);
    a138 ?? a138;
FuzzerInjectionPoint(116);
    const v140 = a137.unicodeSets;
FuzzerInjectionPoint(117);
    v140 ?? v140;
FuzzerInjectionPoint(118);
    a137.multiline;
FuzzerInjectionPoint(119);
    const v145 = {

        p(a144) {
FuzzerInjectionPoint(121);
            return a137;
FuzzerInjectionPoint(122);
        },

    };
FuzzerInjectionPoint(124);
    function F146(a148, a149, a150) {
FuzzerInjectionPoint(125);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(126);
    }
FuzzerInjectionPoint(127);
    F146[574] = F146;
FuzzerInjectionPoint(128);
    return v140;
FuzzerInjectionPoint(129);
}
FuzzerInjectionPoint(130);
f136(Uint8Array);
FuzzerInjectionPoint(131);
f136(v134);
FuzzerInjectionPoint(132);
%OptimizeMaglevOnNextCall(f136);
FuzzerInjectionPoint(133);
const v153 = f136(v135);
FuzzerInjectionPoint(134);
v153 || v153;