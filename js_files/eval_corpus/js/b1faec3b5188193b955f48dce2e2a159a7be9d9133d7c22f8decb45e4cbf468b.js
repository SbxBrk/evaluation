
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WeakMap();

const v4 = new Float64Array(4);

const v7 = new Uint8ClampedArray(4024);
FuzzerInjectionPoint(4);
const v10 = new Uint8ClampedArray(512);

const v12 = new Set();
FuzzerInjectionPoint(6);
const v13 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(7);
const v14 = [348.8277428642059];

const v15 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(9);
function F16(a18, a19) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.b = a19;
FuzzerInjectionPoint(12);
    this.a = a19;
FuzzerInjectionPoint(13);
    this.g = a19;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v20 = new F16(v15, v14);

const v21 = new F16(v12, v14);
FuzzerInjectionPoint(17);
const v22 = new F16(v21, v15);
FuzzerInjectionPoint(18);
function f23(a24, a25, a26, a27) {
FuzzerInjectionPoint(19);
    const v50 = {

        ...a25,

        g: Set,

        ...v12,

        [v15]: a25,

        a: Set,

        toString(a29, a30, a31, a32) {
FuzzerInjectionPoint(26);
            a25.valueOf = a27;

            function f35(a36) {
FuzzerInjectionPoint(28);
                const v40 = {

                    g: a36,

                    toString(a38, a39) {

                        return a36;
FuzzerInjectionPoint(32);
                    },

                    ["d"]: "length",

                    6: a36,

                    65537: a36,

                    h: a36,

                };
FuzzerInjectionPoint(38);
                return v40;
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            const v41 = f35();

            const v42 = f35(v41);
FuzzerInjectionPoint(42);
            function f43(a44, a45, a46, a47) {
FuzzerInjectionPoint(43);
                return { ...v41, __proto__: v42, 3050677988: a44 };
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            f43(v42, v42, "length", "length");
FuzzerInjectionPoint(46);
            return a32;
FuzzerInjectionPoint(47);
        },

        ...a27,

        [a27]: a25,

        e: Set,

        [a26]: v12,

        __proto__: v14,

        h: a24,

    };
FuzzerInjectionPoint(55);
    return v50;

}
FuzzerInjectionPoint(57);
f23(v15, v22, v14, v20);
FuzzerInjectionPoint(58);
f23(v13, v22, v15, v20);
FuzzerInjectionPoint(59);
f23(v13, v20, v14, v21);
FuzzerInjectionPoint(60);
const v57 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(61);
const v58 = [-16787,-1098236850];
FuzzerInjectionPoint(62);
const v59 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(63);
function F60(a62, a63) {
FuzzerInjectionPoint(64);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(65);
    this.f = a62;
FuzzerInjectionPoint(66);
    this.g = a62;
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
new F60(v58, v57);
FuzzerInjectionPoint(69);
new F60(v57, v57);
FuzzerInjectionPoint(70);
const v66 = new F60(v57, v57);
FuzzerInjectionPoint(71);
[v66,v58,[v57,1e-15,0.7445986454425726,v58,-207.33561035990272],-207.33561035990272,v59];
FuzzerInjectionPoint(72);
[-207.33561035990272,v58];
FuzzerInjectionPoint(73);
const v76 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(81);
v76.exports;
FuzzerInjectionPoint(82);
gc();
FuzzerInjectionPoint(83);
let v83 = 4096;
FuzzerInjectionPoint(84);
v10[Uint8ClampedArray] = v83;
FuzzerInjectionPoint(85);
const v84 = %WasmArray();
FuzzerInjectionPoint(86);
v4[WeakMap] = v84;
FuzzerInjectionPoint(87);
v7[0];
FuzzerInjectionPoint(88);
v10[512];
FuzzerInjectionPoint(89);
({"f":v1,"length":v83,} = v7);
FuzzerInjectionPoint(90);
const v87 = %WasmArray();
FuzzerInjectionPoint(91);
a = v83;
FuzzerInjectionPoint(92);
const v95 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(93);
v95.constructor = Symbol;
FuzzerInjectionPoint(94);
v95.fill();