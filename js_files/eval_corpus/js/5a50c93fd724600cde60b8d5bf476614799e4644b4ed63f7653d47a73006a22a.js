
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        d: "byteLength",

        c: "byteLength",

        ..."byteLength",

        [-1]: "-4",

        h: "-4",

        a: f0,

        f: f0,

        __proto__: "-4",

        f: "byteLength",

        ..."-4",

        b: "-4",

        e: "byteLength",

        ["byteLength"]: "-4",

        h: "-4",

        5: "-4",

        g: "-4",

        ["-4"]: "-4",

        a: "byteLength",

        [48465]: "byteLength",

    };
FuzzerInjectionPoint(23);
    return v4;
FuzzerInjectionPoint(24);
}

const v5 = f0();
FuzzerInjectionPoint(26);
const v6 = f0();
FuzzerInjectionPoint(27);
let v7 = f0();
FuzzerInjectionPoint(28);
function f8() {
FuzzerInjectionPoint(29);
    return v7;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
class C12 extends f8 {

    [-4294967296] = -9223372036854775807;

    static p(a14, a15) {
FuzzerInjectionPoint(34);
        ({"a":v7,} = this);

        a15[f8] = v5;
FuzzerInjectionPoint(36);
        v5.__proto__;
FuzzerInjectionPoint(37);
        const v18 = {

            apply: f8,

            call: isNaN,

            construct: f8,

            defineProperty: isNaN,

            deleteProperty: f0,

            get: isNaN,

            getOwnPropertyDescriptor: f0,

            has: f0,

            isExtensible: f0,

            ownKeys: f0,

            preventExtensions: f0,

            set: f8,

            setPrototypeOf: f0,

        };
FuzzerInjectionPoint(52);
        new Proxy(this, v18);
FuzzerInjectionPoint(53);
        const v21 = delete v6[1];
FuzzerInjectionPoint(54);
        let v22 = WebAssembly.JSTag;
FuzzerInjectionPoint(55);
        return v21 < this;
FuzzerInjectionPoint(56);
    }

    static [f8] = f8;

    static n(a25, a26, a27) {
FuzzerInjectionPoint(59);
        v5[399627898];
FuzzerInjectionPoint(60);
        v6[Symbol.replace];
FuzzerInjectionPoint(61);
        [-800825518,-232497576,60666,-48377,4096,127,7008];
FuzzerInjectionPoint(62);
        [64,64,7189,268435456,4096,-13652,-2,2147483648];
FuzzerInjectionPoint(63);
        [40531,65536,-6,4294967295,-128,4,630767801,127];
FuzzerInjectionPoint(64);
        return C12;
FuzzerInjectionPoint(65);
    }

}
FuzzerInjectionPoint(67);
const v35 = new C12();
FuzzerInjectionPoint(68);
const v36 = new C12();
FuzzerInjectionPoint(69);
new C12();
FuzzerInjectionPoint(70);
v6[Symbol.replace] = -4294967296;
FuzzerInjectionPoint(71);
new WeakMap();
FuzzerInjectionPoint(72);
class C42 extends C12 {

    constructor(a44, a45, a46, a47) {
FuzzerInjectionPoint(74);
        super();
FuzzerInjectionPoint(75);
        function f48(a49) {
FuzzerInjectionPoint(76);
            return a49;
FuzzerInjectionPoint(77);
        }
FuzzerInjectionPoint(78);
        class C50 extends f48 {

            static [v6];

            g = 536870912;

            static g = a44;

        }
FuzzerInjectionPoint(83);
    }

    static #d = -4294967296;

    static #b = f8;

    static [f0];

}
FuzzerInjectionPoint(88);
const v51 = new C42(v35, v5, v5, -9223372036854775807);
FuzzerInjectionPoint(89);
const v52 = new C42(C42, v51, v36, 536870912);
FuzzerInjectionPoint(90);
new C42(v52, 536870912, v6, v7);
FuzzerInjectionPoint(91);
[-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(92);
class C57 {

}
FuzzerInjectionPoint(94);
function f60(a61, a62) {
FuzzerInjectionPoint(95);
    const v66 = {

        [a61]: a61,

        d: WeakSet,

        [WeakSet]: a62,

        h: "Dpc",

        ...a61,

        p(a64, a65) {
FuzzerInjectionPoint(102);
            return C57;
FuzzerInjectionPoint(103);
        },

        b: "undefined",

        e: 5,

        [a62]: WeakSet,

        b: C57,

    };
FuzzerInjectionPoint(109);
    return a61;
FuzzerInjectionPoint(110);
}
FuzzerInjectionPoint(111);
const v69 = new Uint8Array(255);
FuzzerInjectionPoint(112);
v69.find(f60);