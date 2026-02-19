
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(4);
FuzzerInjectionPoint(2);
new Float64Array(111);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(257);
FuzzerInjectionPoint(4);
const v11 = new Set();
FuzzerInjectionPoint(5);
const v12 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(6);
const v13 = [348.8277428642059];
FuzzerInjectionPoint(7);
const v14 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(8);
function F15(a17, a18) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a18[0];
FuzzerInjectionPoint(11);
    this.b = a18;
FuzzerInjectionPoint(12);
    this.a = a18;
FuzzerInjectionPoint(13);
    this.g = a18;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v20 = new F15(v14, v13);
FuzzerInjectionPoint(16);
const v21 = new F15(v11, v13);
FuzzerInjectionPoint(17);
const v22 = new F15(v21, v14);
FuzzerInjectionPoint(18);
const v23 = v22?.constructor;
FuzzerInjectionPoint(19);
try { new v23(Set, F15); } catch (e) {}
FuzzerInjectionPoint(20);
function f25(a26, a27, a28, a29) {
FuzzerInjectionPoint(21);
    try { a26.pop(); } catch (e) {}
FuzzerInjectionPoint(22);
    a27.b;
FuzzerInjectionPoint(23);
    try { a28.pop(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v55 = {

        ...a27,

        g: Set,

        ...v11,

        [v14]: a27,

        a: Set,

        toString(a34, a35, a36, a37) {
FuzzerInjectionPoint(31);
            a27.valueOf = a29;
FuzzerInjectionPoint(32);
            function f40(a41) {
FuzzerInjectionPoint(33);
                const v45 = {

                    g: a41,

                    toString(a43, a44) {
FuzzerInjectionPoint(36);
                        return a41;
FuzzerInjectionPoint(37);
                    },

                    ["d"]: "length",

                    6: a41,

                    65537: a41,

                    h: a41,

                };
FuzzerInjectionPoint(43);
                return v45;
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            const v46 = f40();
FuzzerInjectionPoint(46);
            const v47 = f40(v46);
FuzzerInjectionPoint(47);
            function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(48);
                return { ...v46, __proto__: v47, 3050677988: a49 };
FuzzerInjectionPoint(49);
            }
FuzzerInjectionPoint(50);
            f48(v47, v47, "length", "length");
FuzzerInjectionPoint(51);
            return a37;
FuzzerInjectionPoint(52);
        },

        ...a29,

        [a29]: a27,

        e: Set,

        [a28]: v11,

        __proto__: v13,

        h: a26,

    };
FuzzerInjectionPoint(60);
    return v55;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f25.arguments;
FuzzerInjectionPoint(63);
const v57 = f25(v14, v22, v13, v20);
FuzzerInjectionPoint(64);
try { v57.toString(v22, f25, F15, F15); } catch (e) {}
FuzzerInjectionPoint(65);
f25(v12, v22, v14, v20);
FuzzerInjectionPoint(66);
f25(v12, v20, v13, v21);
FuzzerInjectionPoint(67);
const v64 = [4294967297];
FuzzerInjectionPoint(68);
const v67 = new Uint32Array([11,-65535,1154458564,256,1073741824,-1024]);
FuzzerInjectionPoint(69);
try { v67.slice(v13, v12); } catch (e) {}
FuzzerInjectionPoint(70);
const v69 = -v64;
FuzzerInjectionPoint(71);
v69 * v69;
FuzzerInjectionPoint(72);
const v71 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(73);
const v72 = [-16787,-1098236850];
FuzzerInjectionPoint(74);
const v73 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(75);
function F74(a76, a77) {
FuzzerInjectionPoint(76);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(77);
    try { this.propertyIsEnumerable(v14); } catch (e) {}
FuzzerInjectionPoint(78);
    this.f = a76;
FuzzerInjectionPoint(79);
    this.g = a76;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
const v79 = new F74(v72, v71);
FuzzerInjectionPoint(82);
v79.f;
FuzzerInjectionPoint(83);
new F74(v71, v71);
FuzzerInjectionPoint(84);
const v82 = new F74(v71, v71);
FuzzerInjectionPoint(85);
[v82,v72,[v71,1e-15,0.7445986454425726,v72,-207.33561035990272],-207.33561035990272,v73];
FuzzerInjectionPoint(86);
[-207.33561035990272,v72];
FuzzerInjectionPoint(87);
const v92 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(95);
v92.exports;
FuzzerInjectionPoint(96);
const v98 = gc();
FuzzerInjectionPoint(97);
v98 ?? v98;
FuzzerInjectionPoint(98);
new Map();
FuzzerInjectionPoint(99);
const v105 = Symbol.iterator;
FuzzerInjectionPoint(100);
const v107 = {

    [v105]() {
FuzzerInjectionPoint(102);
    },

};