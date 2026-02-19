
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
    a8[0];
FuzzerInjectionPoint(8);
    this.b = a8;
FuzzerInjectionPoint(9);
    this.a = a8;
FuzzerInjectionPoint(10);
    this.g = a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = new F5(v4, v3);
FuzzerInjectionPoint(13);
const v11 = new F5(v1, v3);
FuzzerInjectionPoint(14);
const v12 = new F5(v11, v4);
FuzzerInjectionPoint(15);
const v13 = v12?.constructor;
FuzzerInjectionPoint(16);
try { new v13(Set, F5); } catch (e) {}
FuzzerInjectionPoint(17);
function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(18);
    try { a16.pop(); } catch (e) {}
FuzzerInjectionPoint(19);
    a17.b;
FuzzerInjectionPoint(20);
    try { a18.pop(); } catch (e) {}
FuzzerInjectionPoint(21);
    const v45 = {

        ...a17,

        g: Set,

        ...v1,

        [v4]: a17,

        a: Set,

        toString(a24, a25, a26, a27) {
FuzzerInjectionPoint(28);
            a17.valueOf = a19;
FuzzerInjectionPoint(29);
            function f30(a31) {
FuzzerInjectionPoint(30);
                const v35 = {

                    g: a31,

                    toString(a33, a34) {
FuzzerInjectionPoint(33);
                        return a31;
FuzzerInjectionPoint(34);
                    },

                    ["d"]: "length",

                    6: a31,

                    65537: a31,

                    h: a31,

                };
FuzzerInjectionPoint(40);
                return v35;
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            const v36 = f30();
FuzzerInjectionPoint(43);
            const v37 = f30(v36);
FuzzerInjectionPoint(44);
            function f38(a39, a40, a41, a42) {
FuzzerInjectionPoint(45);
                return { ...v36, __proto__: v37, 3050677988: a39 };
FuzzerInjectionPoint(46);
            }
FuzzerInjectionPoint(47);
            f38(v37, v37, "length", "length");
FuzzerInjectionPoint(48);
            return a27;
FuzzerInjectionPoint(49);
        },

        ...a19,

        [a19]: a17,

        e: Set,

        [a18]: v1,

        __proto__: v3,

        h: a16,

    };
FuzzerInjectionPoint(57);
    return v45;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f15.arguments;
FuzzerInjectionPoint(60);
const v47 = f15(v4, v12, v3, v10);
FuzzerInjectionPoint(61);
try { v47.toString(v12, f15, F5, F5); } catch (e) {}
FuzzerInjectionPoint(62);
f15(v2, v12, v4, v10);
FuzzerInjectionPoint(63);
f15(v2, v10, v3, v11);
FuzzerInjectionPoint(64);
const v54 = [4294967297];
FuzzerInjectionPoint(65);
const v57 = new Uint32Array([11,-65535,1154458564,256,1073741824,-1024]);
FuzzerInjectionPoint(66);
try { v57.slice(v3, v2); } catch (e) {}
FuzzerInjectionPoint(67);
const v59 = -v54;
FuzzerInjectionPoint(68);
v59 * v59;
FuzzerInjectionPoint(69);
const v61 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(70);
const v62 = [-16787,-1098236850];
FuzzerInjectionPoint(71);
const v63 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(72);
function F64(a66, a67) {
FuzzerInjectionPoint(73);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(74);
    try { this.propertyIsEnumerable(v4); } catch (e) {}
FuzzerInjectionPoint(75);
    this.f = a66;
FuzzerInjectionPoint(76);
    this.g = a66;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
const v69 = new F64(v62, v61);
FuzzerInjectionPoint(79);
v69.f;
FuzzerInjectionPoint(80);
new F64(v61, v61);
FuzzerInjectionPoint(81);
const v72 = new F64(v61, v61);
FuzzerInjectionPoint(82);
[v72,v62,[v61,1e-15,0.7445986454425726,v62,-207.33561035990272],-207.33561035990272,v63];
FuzzerInjectionPoint(83);
[-207.33561035990272,v62];
FuzzerInjectionPoint(84);
const v82 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(92);
v82.exports;
FuzzerInjectionPoint(93);
const v88 = gc();
FuzzerInjectionPoint(94);
v88 ?? v88;