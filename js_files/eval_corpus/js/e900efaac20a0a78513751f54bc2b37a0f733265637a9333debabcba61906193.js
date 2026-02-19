
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v17 = new Float32Array(58);
FuzzerInjectionPoint(4);
    v17.lastIndexOf(58);
FuzzerInjectionPoint(5);
    this.f = a14;
FuzzerInjectionPoint(6);
    this.g = a11;
FuzzerInjectionPoint(7);
    this.b = a14;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v19 = new F9(0n, 65034n, "d", "undefined");
FuzzerInjectionPoint(10);
new F9(v19, 65034n, "d", "undefined");
FuzzerInjectionPoint(11);
new F9("d", 65034n, "undefined", "536870889");
FuzzerInjectionPoint(12);
const v26 = new Set();
FuzzerInjectionPoint(13);
const v27 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(14);
const v28 = [348.8277428642059];
FuzzerInjectionPoint(15);
const v29 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(16);
function F30(a32, a33) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    a33[0];
FuzzerInjectionPoint(19);
    this.b = a33;
FuzzerInjectionPoint(20);
    this.a = a33;
FuzzerInjectionPoint(21);
    this.g = a33;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v35 = new F30(v29, v28);
FuzzerInjectionPoint(24);
const v36 = new F30(v26, v28);
FuzzerInjectionPoint(25);
const v37 = new F30(v36, v29);
FuzzerInjectionPoint(26);
const v38 = v37?.constructor;
FuzzerInjectionPoint(27);
try { new v38(Set, F30); } catch (e) {}
FuzzerInjectionPoint(28);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(29);
    try { a41.pop(); } catch (e) {}
FuzzerInjectionPoint(30);
    a42.b;
FuzzerInjectionPoint(31);
    try { a43.pop(); } catch (e) {}
FuzzerInjectionPoint(32);
    const v70 = {

        ...a42,

        g: Set,

        ...v26,

        [v29]: a42,

        a: Set,

        toString(a49, a50, a51, a52) {
FuzzerInjectionPoint(39);
            a42.valueOf = a44;
FuzzerInjectionPoint(40);
            function f55(a56) {
FuzzerInjectionPoint(41);
                const v60 = {

                    g: a56,

                    toString(a58, a59) {
FuzzerInjectionPoint(44);
                        return a56;
FuzzerInjectionPoint(45);
                    },

                    ["d"]: "length",

                    6: a56,

                    65537: a56,

                    h: a56,

                };
FuzzerInjectionPoint(51);
                return v60;
FuzzerInjectionPoint(52);
            }
FuzzerInjectionPoint(53);
            const v61 = f55();
FuzzerInjectionPoint(54);
            const v62 = f55(v61);
FuzzerInjectionPoint(55);
            function f63(a64, a65, a66, a67) {
FuzzerInjectionPoint(56);
                return { ...v61, __proto__: v62, 3050677988: a64 };
FuzzerInjectionPoint(57);
            }
FuzzerInjectionPoint(58);
            f63(v62, v62, "length", "length");
FuzzerInjectionPoint(59);
            return a52;
FuzzerInjectionPoint(60);
        },

        ...a44,

        [a44]: a42,

        e: Set,

        [a43]: v26,

        __proto__: v28,

        h: a41,

    };
FuzzerInjectionPoint(68);
    return v70;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f40.arguments;
FuzzerInjectionPoint(71);
const v72 = f40(v29, v37, v28, v35);
FuzzerInjectionPoint(72);
try { v72.toString(v37, f40, F30, F30); } catch (e) {}
FuzzerInjectionPoint(73);
f40(v27, v37, v29, v35);
FuzzerInjectionPoint(74);
f40(v27, v35, v28, v36);
FuzzerInjectionPoint(75);
const v79 = [4294967297];
FuzzerInjectionPoint(76);
const v82 = new Uint32Array([11,-65535,1154458564,256,1073741824,-1024]);
FuzzerInjectionPoint(77);
try { v82.slice(v28, v27); } catch (e) {}
FuzzerInjectionPoint(78);
const v84 = -v79;
FuzzerInjectionPoint(79);
v84 * v84;
FuzzerInjectionPoint(80);
const v86 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(81);
const v87 = [-16787,-1098236850];
FuzzerInjectionPoint(82);
const v88 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(83);
function F89(a91, a92) {
FuzzerInjectionPoint(84);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(85);
    try { this.propertyIsEnumerable(v29); } catch (e) {}
FuzzerInjectionPoint(86);
    this.f = a91;
FuzzerInjectionPoint(87);
    this.g = a91;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v94 = new F89(v87, v86);
FuzzerInjectionPoint(90);
v94.f;
FuzzerInjectionPoint(91);
new F89(v86, v86);
FuzzerInjectionPoint(92);
const v97 = new F89(v86, v86);
FuzzerInjectionPoint(93);
[v97,v87,[v86,1e-15,0.7445986454425726,v87,-207.33561035990272],-207.33561035990272,v88];
FuzzerInjectionPoint(94);
[-207.33561035990272,v87];
FuzzerInjectionPoint(95);
const v107 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(103);
v107.exports;
FuzzerInjectionPoint(104);
const v113 = gc();
FuzzerInjectionPoint(105);
v113 ?? v113;