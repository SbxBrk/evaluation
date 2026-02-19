
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v20 = {

    o(a3, a4) {
FuzzerInjectionPoint(3);
        const v18 = {

            n(a7) {
FuzzerInjectionPoint(5);
                let v6 = this;
FuzzerInjectionPoint(6);
                const v8 = %WasmStruct();
FuzzerInjectionPoint(7);
                super[v8] = "caller";
FuzzerInjectionPoint(8);
                super[2147483647] = a3;
FuzzerInjectionPoint(9);
                let v12 = 2.220446049250313e-16;
FuzzerInjectionPoint(10);
                --v6;
FuzzerInjectionPoint(11);
                ++v12;
FuzzerInjectionPoint(12);
                -5 << -1876482135;
FuzzerInjectionPoint(13);
                !(-5 ?? a4);
FuzzerInjectionPoint(14);
                return v6;
FuzzerInjectionPoint(15);
            },

        };
FuzzerInjectionPoint(17);
        try { v18.n(); } catch (e) {}
FuzzerInjectionPoint(18);
        let [] = a3;
FuzzerInjectionPoint(19);
        return a4;
FuzzerInjectionPoint(20);
    },

};
FuzzerInjectionPoint(22);
try {
FuzzerInjectionPoint(23);
    function f21() {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f21.toString();
FuzzerInjectionPoint(26);
    const v24 = new Int16Array(2147483647);
FuzzerInjectionPoint(27);
    v24.includes(2147483647);
FuzzerInjectionPoint(28);
    v20.o();
FuzzerInjectionPoint(29);
    9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(30);
    const v29 = {};
FuzzerInjectionPoint(31);
    const v30 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(32);
    const v32 = Array();
FuzzerInjectionPoint(33);
    class C33 {

        constructor(a35, a36) {
FuzzerInjectionPoint(35);
            a36[3] = a36;
FuzzerInjectionPoint(36);
            Object.defineProperty(v32, "b", { get: Array, set: Array });
FuzzerInjectionPoint(37);
        }

    }
FuzzerInjectionPoint(39);
    new C33(v32, v30);
FuzzerInjectionPoint(40);
} catch(e38) {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
function f40(a41, a42, a43) {
FuzzerInjectionPoint(43);
    let v45 = ({})[1];
FuzzerInjectionPoint(44);
    const v46 = v45--;
FuzzerInjectionPoint(45);
    return v46 / v46;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
new WeakSet();
FuzzerInjectionPoint(48);
function f53() {
FuzzerInjectionPoint(49);
    const v55 = [536870912,4];
FuzzerInjectionPoint(50);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(51);
    const v58 = Math.expm1(-4294967295);
FuzzerInjectionPoint(52);
    v58 - v58;
FuzzerInjectionPoint(53);
    Math.log2(v55);
FuzzerInjectionPoint(54);
    return v58;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f53();
FuzzerInjectionPoint(57);
f53();
FuzzerInjectionPoint(58);
const v71 = new BigUint64Array(333);
FuzzerInjectionPoint(59);
v71.reverse();
FuzzerInjectionPoint(60);
9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(61);
class C75 {

    #e;

}
FuzzerInjectionPoint(64);
const v76 = new C75();
FuzzerInjectionPoint(65);
333 ?? 333;
FuzzerInjectionPoint(66);
function f79() {
FuzzerInjectionPoint(67);
    const v81 = new Date();
FuzzerInjectionPoint(68);
    v81.setUTCMinutes();
FuzzerInjectionPoint(69);
    v81.setMonth();
FuzzerInjectionPoint(70);
    class C84 {

    }
FuzzerInjectionPoint(72);
    function f85(a86) {
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    f85.caller = f85;
FuzzerInjectionPoint(75);
    const v109 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

        0x03, 0x60, 0x01, 0x7F, 0x00, 0x60, 0x02, 0x7F, 0x7D, 0x00,

        0x60, 0x00, 0x01, 0x7C, 0x03, 0x02, 0x01, 0x02, 0x04, 0x01,

        0x00, 0x05, 0x06, 0x01, 0x05, 0x06, 0xE6, 0xBA, 0x03, 0x0D,

        0x05, 0x02, 0x00, 0x00, 0x00, 0x01, 0x06, 0x01, 0x00, 0x07,

        0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00,

        0x0A, 0xA5, 0x01, 0x01, 0xA2, 0x01, 0x11, 0x01, 0x7D, 0x01,

        0x7D, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7D, 0x01,

        0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7E, 0x01,

        0x7E, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01,

        0x7F, 0x43, 0xF2, 0x36, 0x87, 0x48, 0x21, 0x00, 0x43, 0x00,

        0x00, 0x80, 0x7F, 0x21, 0x01, 0x43, 0xA5, 0xD4, 0x68, 0x53,

        0x21, 0x02, 0x44, 0x00, 0x00, 0x00, 0x00, 0x65, 0xCD, 0xCD,

        0x41, 0x21, 0x03, 0x44, 0x67, 0x41, 0xAF, 0xAD, 0xA0, 0x28,

        0xD5, 0x7F, 0x21, 0x04, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x21,

        0x05, 0x42, 0x05, 0x21, 0x06, 0x42, 0xD8, 0xC3, 0x03, 0x21,

        0x07, 0x42, 0x0F, 0x21, 0x08, 0x41, 0xCF, 0x8B, 0x7F, 0x21,

        0x09, 0x42, 0x0D, 0x21, 0x0A, 0x42, 0x7E, 0x21, 0x0B, 0x44,

        0xFA, 0x7B, 0x4B, 0xE1, 0xA6, 0x2F, 0xDB, 0xFF, 0x21, 0x0C,

        0x44, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xEF, 0xFF, 0x21,

        0x0D, 0x44, 0x7C, 0xC2, 0xC2, 0xD3, 0x5D, 0xB2, 0x7B, 0x40,

        0x21, 0x0E, 0x20, 0x09, 0xB7, 0x21, 0x0F, 0x20, 0x05, 0x20,

        0x05, 0x5C, 0x21, 0x10, 0x20, 0x04, 0x0F, 0x0B,

    ])));
FuzzerInjectionPoint(100);
    v109.exports;
FuzzerInjectionPoint(101);
    const v112 = undefined ?? undefined;
FuzzerInjectionPoint(102);
    const v114 = /Aa|bc/mdi.constructor;
FuzzerInjectionPoint(103);
    v114.$4 = v114;
FuzzerInjectionPoint(104);
    function F116(a118, a119) {
FuzzerInjectionPoint(105);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(106);
        const v120 = this.constructor;
FuzzerInjectionPoint(107);
        try { new v120(-55639); } catch (e) {}
FuzzerInjectionPoint(108);
        a118 | a118;
FuzzerInjectionPoint(109);
        this.c = -2116433122;
FuzzerInjectionPoint(110);
    }
FuzzerInjectionPoint(111);
    new F116();
FuzzerInjectionPoint(112);
    v112 ?? v112;
FuzzerInjectionPoint(113);
    let v127 = -(f85 * 23588);
FuzzerInjectionPoint(114);
    v127++;
FuzzerInjectionPoint(115);
    Array ?? Array;
FuzzerInjectionPoint(116);
    function f130(a131, a132, a133) {
FuzzerInjectionPoint(117);
        return f130;
FuzzerInjectionPoint(118);
    }
FuzzerInjectionPoint(119);
    Reflect.isExtensible(f130);
FuzzerInjectionPoint(120);
    Array ?? Array;
FuzzerInjectionPoint(121);
}
FuzzerInjectionPoint(122);
const v137 = f79();
FuzzerInjectionPoint(123);
v137 ?? v137;
FuzzerInjectionPoint(124);
const v140 = Symbol.toStringTag;
FuzzerInjectionPoint(125);
function f142(a143) {
FuzzerInjectionPoint(126);
    return "63515";
FuzzerInjectionPoint(127);
}
FuzzerInjectionPoint(128);
const v144 = ["63515",f142];
FuzzerInjectionPoint(129);
v144.flat(v144);
FuzzerInjectionPoint(130);
v76[v140] = v76;