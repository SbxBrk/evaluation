
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(3);
const v3 = [348.8277428642059];
FuzzerInjectionPoint(4);
const v4 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(5);
function F5(a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.b = a8;
FuzzerInjectionPoint(8);
    this.a = a8;
FuzzerInjectionPoint(9);
    this.g = a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = new F5(v4, v3);
FuzzerInjectionPoint(12);
const v10 = new F5(v1, v3);
FuzzerInjectionPoint(13);
const v11 = new F5(v10, v4);
FuzzerInjectionPoint(14);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(15);
    const v39 = {

        ...a14,

        g: Set,

        ...v1,

        [v4]: a14,

        a: Set,

        toString(a18, a19, a20, a21) {
FuzzerInjectionPoint(22);
            a14.valueOf = a16;
FuzzerInjectionPoint(23);
            function f24(a25) {
FuzzerInjectionPoint(24);
                const v29 = {

                    g: a25,

                    toString(a27, a28) {
FuzzerInjectionPoint(27);
                        return a25;
FuzzerInjectionPoint(28);
                    },

                    ["d"]: "length",

                    6: a25,

                    65537: a25,

                    h: a25,

                };
FuzzerInjectionPoint(34);
                return v29;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            const v30 = f24();
FuzzerInjectionPoint(37);
            const v31 = f24(v30);
FuzzerInjectionPoint(38);
            function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(39);
                return { ...v30, __proto__: v31, 3050677988: a33 };
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            f32(v31, v31, "length", "length");
FuzzerInjectionPoint(42);
            return a21;
FuzzerInjectionPoint(43);
        },

        ...a16,

        [a16]: a14,

        e: Set,

        [a15]: v1,

        __proto__: v3,

        h: a13,

    };
FuzzerInjectionPoint(51);
    return v39;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f12(v4, v11, v3, v9);
FuzzerInjectionPoint(54);
f12(v2, v11, v4, v9);
FuzzerInjectionPoint(55);
f12(v2, v9, v3, v10);
FuzzerInjectionPoint(56);
const v46 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(57);
const v47 = [-16787,-1098236850];
FuzzerInjectionPoint(58);
const v48 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(59);
function F49(a51, a52) {
FuzzerInjectionPoint(60);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(61);
    this.f = a51;
FuzzerInjectionPoint(62);
    this.g = a51;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
new F49(v47, v46);
FuzzerInjectionPoint(65);
new F49(v46, v46);
FuzzerInjectionPoint(66);
const v55 = new F49(v46, v46);
FuzzerInjectionPoint(67);
[v55,v47,[v46,1e-15,0.7445986454425726,v47,-207.33561035990272],-207.33561035990272,v48];
FuzzerInjectionPoint(68);
[-207.33561035990272,v47];
FuzzerInjectionPoint(69);
const v65 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(77);
v65.exports;
FuzzerInjectionPoint(78);
gc();