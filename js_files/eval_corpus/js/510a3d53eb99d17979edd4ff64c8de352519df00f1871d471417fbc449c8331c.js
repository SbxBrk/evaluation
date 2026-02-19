
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x02, 0x60, 0x01, 0x7C, 0x01, 0x6F, 0x60, 0x05, 0x7D, 0x7F,

        0x7F, 0x7C, 0x7F, 0x00, 0x02, 0x17, 0x01, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x31, 0x00, 0x00, 0x03,

        0x02, 0x01, 0x01, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06,

        0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x01,

        0x09, 0x01, 0x00, 0x0A, 0x9A, 0x01, 0x01, 0x97, 0x01, 0x11,

        0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7E, 0x01, 0x7F,

        0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7C,

        0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7E,

        0x01, 0x7B, 0x01, 0x6F, 0x20, 0x00, 0x20, 0x00, 0x5D, 0x21,

        0x05, 0x43, 0x00, 0x00, 0x80, 0x4E, 0x21, 0x06, 0x20, 0x06,

        0xA8, 0x21, 0x07, 0x20, 0x03, 0xFC, 0x07, 0x21, 0x08, 0x20,

        0x00, 0xFC, 0x01, 0x21, 0x09, 0x20, 0x03, 0xFC, 0x02, 0x21,

        0x0A, 0x20, 0x08, 0x20, 0x08, 0x56, 0x21, 0x0B, 0x20, 0x0B,

        0xB2, 0x21, 0x0C, 0x20, 0x06, 0xFC, 0x05, 0x21, 0x0D, 0x44,

        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xF0, 0x41, 0x21, 0x0E,

        0x20, 0x0E, 0xB1, 0x21, 0x0F, 0x44, 0x00, 0x00, 0x00, 0x00,

        0x00, 0x00, 0x00, 0x00, 0x21, 0x10, 0x43, 0x00, 0x00, 0x40,

        0x40, 0x21, 0x11, 0x42, 0xFF, 0xFF, 0xFF, 0xFF, 0x6F, 0x21,

        0x12, 0x20, 0x11, 0xFC, 0x05, 0x21, 0x13, 0x20, 0x12, 0xFD,

        0x12, 0x21, 0x14, 0x20, 0x10, 0x10, 0x00, 0x21, 0x15, 0x0B,

    ])),

    { imports: {

        import_0_v1: Date,

    } });
FuzzerInjectionPoint(31);
    v29.exports.w0();
FuzzerInjectionPoint(32);
    let v33;
FuzzerInjectionPoint(33);
    try { v33 = v29["n"]("add_32bit_int", v29); } catch (e) {}
FuzzerInjectionPoint(34);
    try { new v33(); } catch (e) {}
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
class C37 {

    [0.18994895329746464] = 9223372036854775807;

    toString(a39) {
FuzzerInjectionPoint(39);
        const v40 = { __proto__: this };
FuzzerInjectionPoint(40);
        const v44 = new Int8Array(4096);
FuzzerInjectionPoint(41);
        for (const v45 in v44) {
FuzzerInjectionPoint(42);
            Uint8ClampedArray--;
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
        a39.length = 4;
FuzzerInjectionPoint(45);
    }

    5;

    static #h = 9223372036854775807;

    static #b = 0.18994895329746464;

}
FuzzerInjectionPoint(50);
const v48 = new C37();
FuzzerInjectionPoint(51);
new C37();
FuzzerInjectionPoint(52);
function f50() {
FuzzerInjectionPoint(53);
    return C37;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v52 = [C37,v48,[f50,v48,C37,0.18994895329746464]];
FuzzerInjectionPoint(56);
class C53 extends C37 {

    97 = f50;

    constructor(a55, a56) {
FuzzerInjectionPoint(59);
        class C57 {

            static #c;

            toString(a59) {
FuzzerInjectionPoint(62);
                try {
FuzzerInjectionPoint(63);
                    -(typeof this);
FuzzerInjectionPoint(64);
                    ("symbol").#c;
FuzzerInjectionPoint(65);
                } catch(e64) {
FuzzerInjectionPoint(66);
                }
FuzzerInjectionPoint(67);
            }

        }
FuzzerInjectionPoint(69);
        const v65 = new C57();
FuzzerInjectionPoint(70);
        function f66() {
FuzzerInjectionPoint(71);
            v65.toString();
FuzzerInjectionPoint(72);
            return f66;
FuzzerInjectionPoint(73);
        }
FuzzerInjectionPoint(74);
        f66();
FuzzerInjectionPoint(75);
        %OptimizeMaglevOnNextCall(f66);
FuzzerInjectionPoint(76);
        super();
FuzzerInjectionPoint(77);
        function f69(a70, a71, a72) {
FuzzerInjectionPoint(78);
            (typeof -9223372036854775808n).valueOf();
FuzzerInjectionPoint(79);
            return f69;
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
        f69();
FuzzerInjectionPoint(82);
        f69();
FuzzerInjectionPoint(83);
        super.d = C37;
FuzzerInjectionPoint(84);
    }

    o(a79, a80, a81, a82) {
FuzzerInjectionPoint(86);
        new f50(f50, f50, f50);
FuzzerInjectionPoint(87);
        const v87 = [Array(9223372036854775807)];
FuzzerInjectionPoint(88);
        const v88 = { arguments: v87, type: "function" };
FuzzerInjectionPoint(89);
        try {
FuzzerInjectionPoint(90);
            return Uint16Array;
FuzzerInjectionPoint(91);
            const v91 = /Q(?<a>(?<b>(?<c>(?<d>.).).).)\xf0\x9f\x92\xa9?/mdiy;
FuzzerInjectionPoint(92);
            const v94 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(93);
            v94.join(v91);
FuzzerInjectionPoint(94);
            const v96 = [a80];
FuzzerInjectionPoint(95);
            Reflect.apply(("add_32bit_int").matchAll, C37, v96);
FuzzerInjectionPoint(96);
        } finally {
FuzzerInjectionPoint(97);
            const v99 = [C37,a81,a81];
FuzzerInjectionPoint(98);
            [C37,[v99,0.18994895329746464,v99],0.18994895329746464,C37];
FuzzerInjectionPoint(99);
        }
FuzzerInjectionPoint(100);
        return a81;
FuzzerInjectionPoint(101);
    }

}
FuzzerInjectionPoint(103);
new C53(v52, C37);
FuzzerInjectionPoint(104);
new C53(v48);
FuzzerInjectionPoint(105);
new C53(C37, v48);
FuzzerInjectionPoint(106);
function f105() {
FuzzerInjectionPoint(107);
    function f106(a107) {
FuzzerInjectionPoint(108);
        const v110 = new WeakMap();
FuzzerInjectionPoint(109);
        class C111 {

            constructor(a113, a114) {
FuzzerInjectionPoint(111);
                v110.set(v110);
FuzzerInjectionPoint(112);
            }

        }
FuzzerInjectionPoint(114);
        new C111();
FuzzerInjectionPoint(115);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(116);
        return f105;
FuzzerInjectionPoint(117);
    }
FuzzerInjectionPoint(118);
    f106();
FuzzerInjectionPoint(119);
    f106();
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
function f123() {
FuzzerInjectionPoint(122);
}
FuzzerInjectionPoint(123);
f105.prototype.constructor();
FuzzerInjectionPoint(124);
f105();