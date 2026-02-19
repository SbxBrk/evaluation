
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    1182082465;

    b;

    #p(a5, a6) {
FuzzerInjectionPoint(5);
        if (a6) {
FuzzerInjectionPoint(6);
            try { new a6(); } catch (e) {}
FuzzerInjectionPoint(7);
        } else {
FuzzerInjectionPoint(8);
            const v8 = %WasmArray();
FuzzerInjectionPoint(9);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
                v8["p"] = v9;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a6;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
try { new C3(); } catch (e) {}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
class C15 extends C3 {

    d = 10;

    set f(a17) {
FuzzerInjectionPoint(23);
        this[-1] = super.b;
FuzzerInjectionPoint(24);
        try {
FuzzerInjectionPoint(25);
            super.charAt();
FuzzerInjectionPoint(26);
        } catch(e20) {
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        const v23 = { maxByteLength: 65535 };
FuzzerInjectionPoint(29);
        Float32Array();
FuzzerInjectionPoint(30);
    }

}
FuzzerInjectionPoint(32);
try { C15(); } catch (e) {}
FuzzerInjectionPoint(33);
C15[1182082465] = C15;
FuzzerInjectionPoint(34);
new C15();
FuzzerInjectionPoint(35);
new C15();
FuzzerInjectionPoint(36);
[4.0,4.0,0.7145221438100919,2.220446049250313e-16,2.2250738585072014e-308];
FuzzerInjectionPoint(37);
[-2.0,-1.6386245265676276e+308,-1000000000000.0,-3.0,4.027740009594387,8.812563252891533,945.0009038664462];
FuzzerInjectionPoint(38);
[-2.2250738585072014e-308,27496.832269725506];
FuzzerInjectionPoint(39);
[-305262929,-1268544497,-65536,1681961918,-1073741824,34331];
FuzzerInjectionPoint(40);
[-729982479,5,7,399899519,4,42602];
FuzzerInjectionPoint(41);
const v35 = [9007199254740990,-2147483647,-2147483649,-11,-4294967297,37043];
FuzzerInjectionPoint(42);
try { v35.toString(); } catch (e) {}
FuzzerInjectionPoint(43);
const v37 = /[uy]/si;
FuzzerInjectionPoint(44);
v37.b = v37;
FuzzerInjectionPoint(45);
const v38 = /(?:ab|cde)(x)(x)(x)\3Axyz??/udsgiy;
FuzzerInjectionPoint(46);
try { v38(); } catch (e) {}
FuzzerInjectionPoint(47);
const v40 = /(?<!)pBa\nb\bc?/musg;
FuzzerInjectionPoint(48);
new Uint16Array();
FuzzerInjectionPoint(49);
class C45 {

    toString() {
FuzzerInjectionPoint(51);
        super[this];
FuzzerInjectionPoint(52);
    }

}
FuzzerInjectionPoint(54);
try { C45(); } catch (e) {}
FuzzerInjectionPoint(55);
Uint8Array.f = Uint8Array;
FuzzerInjectionPoint(56);
new Uint8Array();
FuzzerInjectionPoint(57);
2682 | 2682;
FuzzerInjectionPoint(58);
new Int16Array();
FuzzerInjectionPoint(59);
function F55() {
FuzzerInjectionPoint(60);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(61);
    const v62 = {

        [-408039.50780743745]: -536870912,

        get a() {
FuzzerInjectionPoint(64);
        },

    };
FuzzerInjectionPoint(66);
    for (const v63 in v62) {
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    const v64 = {};
FuzzerInjectionPoint(69);
    const v66 = new Uint16Array();
FuzzerInjectionPoint(70);
    const v67 = v66.indexOf();
FuzzerInjectionPoint(71);
    function f68(a69, a70, a71) {
FuzzerInjectionPoint(72);
        const v73 = -(a69 ?? a69);
FuzzerInjectionPoint(73);
        class C74 {

        }
FuzzerInjectionPoint(75);
        const v75 = new C74();
FuzzerInjectionPoint(76);
        const v76 = v75?.__defineGetter__;
FuzzerInjectionPoint(77);
        try { v76(); } catch (e) {}
FuzzerInjectionPoint(78);
        const v78 = new C74();
FuzzerInjectionPoint(79);
        const v79 = v78?.constructor;
FuzzerInjectionPoint(80);
        try { new v79(); } catch (e) {}
FuzzerInjectionPoint(81);
        const v81 = new C74();
FuzzerInjectionPoint(82);
        try { v81.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(83);
        const v83 = a69 ?? a69;
FuzzerInjectionPoint(84);
        v83 === v83;
FuzzerInjectionPoint(85);
        const v85 = v83 ^ v83;
FuzzerInjectionPoint(86);
        v85 === v85;
FuzzerInjectionPoint(87);
        Uint8Array.length = Uint8Array;
FuzzerInjectionPoint(88);
        Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(89);
        const v88 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(90);
        for (let v89 = 0; v89 < 5; v89++) {
FuzzerInjectionPoint(91);
            -v89;
FuzzerInjectionPoint(92);
            let v91 = v88[v89];
FuzzerInjectionPoint(93);
            v91--;
FuzzerInjectionPoint(94);
        }
FuzzerInjectionPoint(95);
        v83 / v83;
FuzzerInjectionPoint(96);
        const v121 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x19,

            0x03, 0x60, 0x03, 0x7D, 0x7C, 0x7D, 0x01, 0x6F, 0x60, 0x00,

            0x01, 0x6F, 0x60, 0x09, 0x7D, 0x7F, 0x7F, 0x7C, 0x7C, 0x7C,

            0x7D, 0x7D, 0x7F, 0x01, 0x7C, 0x02, 0x2F, 0x02, 0x07, 0x69,

            0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

            0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x36, 0x38, 0x00,

            0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76,

            0x35, 0x37, 0x00, 0x01, 0x03, 0x02, 0x01, 0x02, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x02, 0x09, 0x01, 0x00, 0x0A, 0x9B,

            0x01, 0x01, 0x98, 0x01, 0x11, 0x01, 0x7E, 0x01, 0x7E, 0x01,

            0x7E, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7C, 0x01,

            0x7D, 0x01, 0x7C, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01,

            0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x6F, 0x01, 0x6F, 0x42,

            0xF4, 0xF4, 0x7C, 0x21, 0x09, 0x42, 0x01, 0x21, 0x0A, 0x42,

            0x10, 0x21, 0x0B, 0x41, 0x07, 0x21, 0x0C, 0x41, 0x0A, 0x21,

            0x0D, 0x41, 0xF1, 0xFF, 0xFF, 0xFF, 0x00, 0x21, 0x0E, 0x44,

            0xB6, 0xEA, 0x26, 0xB4, 0x08, 0xCB, 0xD4, 0xFF, 0x21, 0x0F,

            0x43, 0x00, 0x00, 0x80, 0xFF, 0x21, 0x10, 0x44, 0x00, 0x00,

            0x00, 0x00, 0x00, 0x00, 0x10, 0x00, 0x21, 0x11, 0x42, 0xFD,

            0x90, 0x7D, 0x21, 0x12, 0x42, 0x80, 0x08, 0x21, 0x13, 0x42,

            0x81, 0x80, 0x80, 0x80, 0x70, 0x21, 0x14, 0x43, 0xDD, 0x54,

            0xC1, 0xC0, 0x21, 0x15, 0x43, 0x00, 0x00, 0x7A, 0xC4, 0x21,

            0x16, 0x43, 0xEC, 0x1F, 0x25, 0xC4, 0x21, 0x17, 0x20, 0x06,

            0x20, 0x04, 0x20, 0x15, 0x10, 0x00, 0x21, 0x18, 0x20, 0x11,

            0x0F, 0x10, 0x01, 0x21, 0x19, 0x0B,

        ])),

        { imports: {

            import_0_v68: f68,

            import_1_v57: Date,

        } });
FuzzerInjectionPoint(129);
        try { v121.__lookupSetter__(); } catch (e) {}
FuzzerInjectionPoint(130);
        a71 ?? a71;
FuzzerInjectionPoint(131);
        function f124() {
FuzzerInjectionPoint(132);
            const v130 = {

                [-4.671966345529839e+307](a127) {
FuzzerInjectionPoint(134);
                },

                set c(a129) {
FuzzerInjectionPoint(136);
                },

            };
FuzzerInjectionPoint(138);
            return v40;
FuzzerInjectionPoint(139);
        }
FuzzerInjectionPoint(140);
        class C131 {

            [f124] = f124;

        }
FuzzerInjectionPoint(143);
        try { C131(); } catch (e) {}
FuzzerInjectionPoint(144);
        try { C131(); } catch (e) {}
FuzzerInjectionPoint(145);
        try { ("function").matchAll(v67); } catch (e) {}
FuzzerInjectionPoint(146);
        [];
FuzzerInjectionPoint(147);
        const v137 = { arguments: v73 };
FuzzerInjectionPoint(148);
        const v141 = {

            [a69](a139, a140) {
FuzzerInjectionPoint(150);
            },

        };
FuzzerInjectionPoint(152);
    }
FuzzerInjectionPoint(153);
    f68(v67);
FuzzerInjectionPoint(154);
    f68();
FuzzerInjectionPoint(155);
    function F144() {
FuzzerInjectionPoint(156);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(157);
    }
FuzzerInjectionPoint(158);
    let v146 = 0;
FuzzerInjectionPoint(159);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(160);
        v146++;
FuzzerInjectionPoint(161);
        v146 < 5;
FuzzerInjectionPoint(162);
    }
FuzzerInjectionPoint(163);
    Date[Symbol] = F55;
FuzzerInjectionPoint(164);
    with (Date) {
FuzzerInjectionPoint(165);
        try { prototype.setFullYear(); } catch (e) {}
FuzzerInjectionPoint(166);
    }
FuzzerInjectionPoint(167);
}
FuzzerInjectionPoint(168);
new F55();