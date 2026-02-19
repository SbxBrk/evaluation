
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -Infinity;
FuzzerInjectionPoint(2);
class C3 {

    o(a5, a6) {
FuzzerInjectionPoint(4);
        this.__proto__ = a5;
FuzzerInjectionPoint(5);
        Math.sinh("asyncDispose");
FuzzerInjectionPoint(6);
        let v10 = a5 ** a6;
FuzzerInjectionPoint(7);
        Math.clz32(a6);
FuzzerInjectionPoint(8);
        const v12 = a6 * v10;
FuzzerInjectionPoint(9);
        v10--;
FuzzerInjectionPoint(10);
        return v12;
FuzzerInjectionPoint(11);
    }

    ["asyncDispose"] = v1;

    2821 = -2.0;

    [-2.0] = C3;

    0;

    268435440 = v1;

    static #a;

    #b = C3;

    a;

    [v1] = -2.0;

}
FuzzerInjectionPoint(22);
try { C3.bind(v1); } catch (e) {}
FuzzerInjectionPoint(23);
const v15 = new C3();
FuzzerInjectionPoint(24);
v15[2821] = v15;
FuzzerInjectionPoint(25);
const v16 = new C3();
FuzzerInjectionPoint(26);
v16[268435440];
FuzzerInjectionPoint(27);
new C3();
FuzzerInjectionPoint(28);
0 >>> 0;
FuzzerInjectionPoint(29);
new Int32Array(0);
FuzzerInjectionPoint(30);
129 + 129;
FuzzerInjectionPoint(31);
new Int16Array(129);
FuzzerInjectionPoint(32);
new BigInt64Array(90);
FuzzerInjectionPoint(33);
let v30 = -2.220446049250313e-16;
FuzzerInjectionPoint(34);
-1.3716157218970105e+308 + -1.3716157218970105e+308;
FuzzerInjectionPoint(35);
class C34 {

    #h;

    constructor(a36, a37) {
FuzzerInjectionPoint(38);
        this[536870887] = this;
FuzzerInjectionPoint(39);
        2 >> 2;
FuzzerInjectionPoint(40);
        const v42 = v30 || 32652;
FuzzerInjectionPoint(41);
        try {
FuzzerInjectionPoint(42);
            super.padEnd(-1.3716157218970105e+308, C34, a37, v42);
FuzzerInjectionPoint(43);
        } catch(e44) {
FuzzerInjectionPoint(44);
            const v45 = e44?.constructor;
FuzzerInjectionPoint(45);
            try { new v45("asyncDispose"); } catch (e) {}
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        v30 = a36;
FuzzerInjectionPoint(48);
        const v47 = %WasmArray();
FuzzerInjectionPoint(49);
        try {
FuzzerInjectionPoint(50);
            this.getOwnPropertyDescriptor(-1.7976931348623157e+308, this);
FuzzerInjectionPoint(51);
        } catch(e49) {
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
    }

    static [-1.3716157218970105e+308];

    536870887 = v30;

}
FuzzerInjectionPoint(57);
const v50 = C34?.toString;
FuzzerInjectionPoint(58);
try { new v50(); } catch (e) {}
FuzzerInjectionPoint(59);
let v52 = new C34(-1.7976931348623157e+308, -1.3716157218970105e+308);
FuzzerInjectionPoint(60);
new C34(-1.7976931348623157e+308, -1.3716157218970105e+308);
FuzzerInjectionPoint(61);
const v54 = new C34(v30, -1.3716157218970105e+308);
FuzzerInjectionPoint(62);
v54[536870887] = v54;
FuzzerInjectionPoint(63);
try { ("37418").substr(v16, Int16Array); } catch (e) {}
FuzzerInjectionPoint(64);
class C59 {

    static {
FuzzerInjectionPoint(66);
        let v61 = new WebAssembly.Memory({ initial: 5, address: 'i32' });
FuzzerInjectionPoint(67);
        const v62 = v61?.constructor;
FuzzerInjectionPoint(68);
        try { new v62("37418"); } catch (e) {}
FuzzerInjectionPoint(69);
        this.f = this;
FuzzerInjectionPoint(70);
        super.h = v54;
FuzzerInjectionPoint(71);
    }

    constructor(a65, a66) {
FuzzerInjectionPoint(73);
        a65--;
FuzzerInjectionPoint(74);
        -a66;
FuzzerInjectionPoint(75);
        ({"c":v52,"h":a65,} = this);
FuzzerInjectionPoint(76);
        const v69 = %WasmStruct();
FuzzerInjectionPoint(77);
        const v70 = ("valueOf")?.a;
FuzzerInjectionPoint(78);
        v70 ?? v70;
FuzzerInjectionPoint(79);
        super.c;
FuzzerInjectionPoint(80);
        let v73 = WebAssembly.JSTag;
FuzzerInjectionPoint(81);
        const v109 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x26,

            0x05, 0x60, 0x00, 0x00, 0x60, 0x01, 0x6F, 0x00, 0x60, 0x07,

            0x7E, 0x7F, 0x7F, 0x7F, 0x7F, 0x7D, 0x7D, 0x00, 0x60, 0x0A,

            0x7C, 0x7D, 0x7E, 0x7F, 0x7D, 0x7C, 0x7E, 0x7C, 0x7F, 0x7D,

            0x00, 0x60, 0x04, 0x7C, 0x7D, 0x7F, 0x7D, 0x00, 0x02, 0x19,

            0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

            0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

            0x37, 0x33, 0x04, 0x00, 0x01, 0x03, 0x02, 0x01, 0x04, 0x04,

            0x01, 0x00, 0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x02,

            0x00, 0x03, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0xD9, 0x01, 0x01,

            0xD6, 0x01, 0x16, 0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7E, 0x01,

            0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7F, 0x01, 0x7F, 0x01,

            0x7E, 0x01, 0x7D, 0x01, 0x7B, 0x01, 0x7E, 0x01, 0x7F, 0x01,

            0x7F, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7C, 0x01,

            0x7E, 0x01, 0x6F, 0x01, 0x7C, 0x01, 0x6F, 0x42, 0x80, 0x04,

            0x21, 0x04, 0x44, 0xC4, 0x8F, 0xED, 0x0B, 0x47, 0xD8, 0xCC,

            0x3F, 0x21, 0x05, 0x42, 0x7E, 0x21, 0x06, 0x44, 0x00, 0x00,

            0x00, 0x00, 0x00, 0x00, 0x00, 0x40, 0x21, 0x07, 0x44, 0x00,

            0x00, 0x00, 0x00, 0x00, 0x00, 0x10, 0x80, 0x21, 0x08, 0x44,

            0x3C, 0x5E, 0x0E, 0xA6, 0x4C, 0x0F, 0x1C, 0x41, 0x21, 0x09,

            0x41, 0x80, 0x80, 0x80, 0x80, 0x04, 0x21, 0x0A, 0x41, 0xDF,

            0x8F, 0x03, 0x21, 0x0B, 0x20, 0x09, 0xBD, 0x21, 0x0C, 0x20,

            0x03, 0x8E, 0x21, 0x0D, 0xFD, 0x0C, 0x8C, 0x25, 0xFA, 0x37,

            0x68, 0x94, 0x39, 0x8E, 0x10, 0xD0, 0x5B, 0x45, 0x9B, 0x73,

            0xE6, 0x28, 0x21, 0x0E, 0x20, 0x00, 0xFC, 0x06, 0x21, 0x0F,

            0x20, 0x06, 0xA7, 0x21, 0x10, 0x41, 0xC9, 0xF1, 0x02, 0x21,

            0x11, 0x43, 0xA5, 0xD4, 0x68, 0x53, 0x21, 0x12, 0x43, 0x00,

            0x00, 0x80, 0x7F, 0x21, 0x13, 0x43, 0x00, 0x00, 0x40, 0x40,

            0x21, 0x14, 0x06, 0x00, 0x44, 0x00, 0x00, 0x00, 0x00, 0x10,

            0x00, 0xF0, 0x40, 0x21, 0x15, 0x20, 0x15, 0xB0, 0x21, 0x16,

            0x07, 0x00, 0x21, 0x17, 0x20, 0x08, 0x9C, 0x21, 0x18, 0x07,

            0x00, 0x21, 0x19, 0x19, 0x0B, 0x0B,

        ])),

        { imports: {

            import_0_v73: v73,

        } });
FuzzerInjectionPoint(119);
    }

}
FuzzerInjectionPoint(121);
try { new C59(-2.0, -2.0); } catch (e) {}
FuzzerInjectionPoint(122);
new C59(-1.3716157218970105e+308, -1.7976931348623157e+308);
FuzzerInjectionPoint(123);
function f112(a113, a114) {
FuzzerInjectionPoint(124);
    const v115 = {};
FuzzerInjectionPoint(125);
    class C116 {

        get e() {
FuzzerInjectionPoint(127);
            for (; 10;) {
FuzzerInjectionPoint(128);
            }
FuzzerInjectionPoint(129);
        }

    }
FuzzerInjectionPoint(131);
    with (/\11/msgiy) {
FuzzerInjectionPoint(132);
        function f121(a122, a123) {
FuzzerInjectionPoint(133);
            const v124 = { f: WeakSet };
FuzzerInjectionPoint(134);
        }
FuzzerInjectionPoint(135);
    }
FuzzerInjectionPoint(136);
}
FuzzerInjectionPoint(137);
f112.prototype;
FuzzerInjectionPoint(138);
const v126 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(144);
function f127() {
FuzzerInjectionPoint(145);
    const v129 = {

        get b() {
FuzzerInjectionPoint(147);
        },

    };
FuzzerInjectionPoint(149);
}
FuzzerInjectionPoint(150);
function f131(a132, a133) {
FuzzerInjectionPoint(151);
}
FuzzerInjectionPoint(152);
class C134 extends Set {

}