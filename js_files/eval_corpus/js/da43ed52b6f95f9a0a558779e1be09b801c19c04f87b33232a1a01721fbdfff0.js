
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = a5;
FuzzerInjectionPoint(4);
    const v6 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        const v10 = { h: v6 };
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    this.c = "c";
FuzzerInjectionPoint(11);
    function f14(a15) {
FuzzerInjectionPoint(12);
        for (const v16 in "g") {
FuzzerInjectionPoint(13);
            [[v16,"g","undefined"],f7,a5,f14,a15];
FuzzerInjectionPoint(14);
            [a15];
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        let v20;
FuzzerInjectionPoint(17);
        try { v20 = a15.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(18);
        const v29 = {

            __proto__: a15,

            e: "undefined",

            3: "63515",

            d: "function",

            f: "63515",

            c: "63515",

            g: F3,

            h: v20,

            83: "c",

            b: this,

            c: "function",

            [a15]: "function",

            b: "function",

            set h(a22) {
FuzzerInjectionPoint(33);
                const v23 = %WasmStruct();
FuzzerInjectionPoint(34);
                [-3.0,-9.102780779204994e+307,-Infinity];
FuzzerInjectionPoint(35);
                [-2.220446049250313e-16,-1e-15,0.0,1000000000.0,383.8761975828452,-1.527137363143222e+308,906714.176678502,-967.9455336179166,-3.0,8.564984977185887];
FuzzerInjectionPoint(36);
                [0.24298232327679492,-267610.97893258,-500.813033201075,333863.90180804697,-1.7976931348623157e+308];
FuzzerInjectionPoint(37);
                new WeakSet();
FuzzerInjectionPoint(38);
            },

        };
FuzzerInjectionPoint(40);
        return v29;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v30 = f14("63515");
FuzzerInjectionPoint(43);
    const v31 = f14("undefined");
FuzzerInjectionPoint(44);
    const v33 = ["function",f14("function")];
FuzzerInjectionPoint(45);
    const v34 = ["63515",v31,f14];
FuzzerInjectionPoint(46);
    [v30,v33,v34,v34];
FuzzerInjectionPoint(47);
    this.d = "g";
FuzzerInjectionPoint(48);
    this.b = a5;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
new F3("c");
FuzzerInjectionPoint(51);
const v38 = new BigInt64Array();
FuzzerInjectionPoint(52);
class C39 {

    constructor(a41, a42, a43, a44) {
FuzzerInjectionPoint(54);
        a41--;
FuzzerInjectionPoint(55);
    }

}
FuzzerInjectionPoint(57);
typeof v38 === "boolean";
FuzzerInjectionPoint(58);
new Uint8Array(4);
FuzzerInjectionPoint(59);
class C56 {

    static #p(a58, a59) {
FuzzerInjectionPoint(61);
    }

    constructor(a61, a62) {
FuzzerInjectionPoint(63);
        const v90 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x17,

            0x04, 0x60, 0x00, 0x00, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7C,

            0x7D, 0x7D, 0x00, 0x60, 0x02, 0x7F, 0x7D, 0x00, 0x60, 0x02,

            0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x03, 0x04, 0x01, 0x00,

            0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x01, 0x00, 0x02,

            0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00,

            0x00, 0x09, 0x01, 0x00, 0x0A, 0x46, 0x01, 0x44, 0x0E, 0x01,

            0x7D, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7E, 0x01, 0x7E, 0x01,

            0x7D, 0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7D, 0x01,

            0x7C, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x06, 0x00, 0x07,

            0x00, 0x21, 0x02, 0x21, 0x03, 0x21, 0x04, 0x21, 0x05, 0x21,

            0x06, 0x21, 0x07, 0x07, 0x01, 0x21, 0x08, 0x21, 0x09, 0x07,

            0x00, 0x21, 0x0A, 0x21, 0x0B, 0x21, 0x0C, 0x21, 0x0D, 0x21,

            0x0E, 0x21, 0x0F, 0x19, 0x0B, 0x0B,

        ])));
FuzzerInjectionPoint(79);
    }

}
FuzzerInjectionPoint(81);
new C56(21001, 20630);
FuzzerInjectionPoint(82);
function f92(a93, a94) {
FuzzerInjectionPoint(83);
    const v99 = {

        p(a96, a97, a98) {
FuzzerInjectionPoint(85);
        },

    };
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
function f102(a103, a104, a105) {
FuzzerInjectionPoint(89);
    try {
FuzzerInjectionPoint(90);
    } catch(e106) {
FuzzerInjectionPoint(91);
    }
FuzzerInjectionPoint(92);
    const v107 = {};
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
const v108 = new BigInt64Array(10);
FuzzerInjectionPoint(95);
v108.toLocaleString();