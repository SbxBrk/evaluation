
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ["m","m","undefined","symbol"];
FuzzerInjectionPoint(2);
const v4 = ["undefined",v3,v3,v3,"symbol"];
FuzzerInjectionPoint(3);
[v4,v4,"m",v4];
FuzzerInjectionPoint(4);
let v13 = new WeakMap();
FuzzerInjectionPoint(5);
const v16 = new Float32Array(127);
FuzzerInjectionPoint(6);
const v17 = v3.constructor;
FuzzerInjectionPoint(7);
try { new v17(v16, v16); } catch (e) {}
FuzzerInjectionPoint(8);
const v21 = new Float64Array(4);
FuzzerInjectionPoint(9);
const v24 = new Uint8ClampedArray(4024);
FuzzerInjectionPoint(10);
const v27 = new Uint8ClampedArray(512);
FuzzerInjectionPoint(11);
const v29 = new Set();
FuzzerInjectionPoint(12);
const v30 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(13);
const v31 = [348.8277428642059];
FuzzerInjectionPoint(14);
const v32 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(15);
function F33(a35, a36) {
FuzzerInjectionPoint(16);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
    this.b = a36;
FuzzerInjectionPoint(18);
    this.a = a36;
FuzzerInjectionPoint(19);
    this.g = a36;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v37 = new F33(v32, v31);
FuzzerInjectionPoint(22);
const v38 = new F33(v29, v31);
FuzzerInjectionPoint(23);
const v39 = new F33(v38, v32);
FuzzerInjectionPoint(24);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(25);
    const v67 = {

        ...a42,

        g: Set,

        ...v29,

        [v32]: a42,

        a: Set,

        toString(a46, a47, a48, a49) {
FuzzerInjectionPoint(32);
            a42.valueOf = a44;
FuzzerInjectionPoint(33);
            function f52(a53) {
FuzzerInjectionPoint(34);
                const v57 = {

                    g: a53,

                    toString(a55, a56) {
FuzzerInjectionPoint(37);
                        return a53;
FuzzerInjectionPoint(38);
                    },

                    ["d"]: "length",

                    6: v30,

                    65537: a53,

                    h: a53,

                };
FuzzerInjectionPoint(44);
                return v57;
FuzzerInjectionPoint(45);
            }
FuzzerInjectionPoint(46);
            const v58 = f52();
FuzzerInjectionPoint(47);
            const v59 = f52(v58);
FuzzerInjectionPoint(48);
            function f60(a61, a62, a63, a64) {
FuzzerInjectionPoint(49);
                return { ...v58, __proto__: v59, 3050677988: a61 };
FuzzerInjectionPoint(50);
            }
FuzzerInjectionPoint(51);
            f60(v59, v59, "length", "length");
FuzzerInjectionPoint(52);
            return a49;
FuzzerInjectionPoint(53);
        },

        ...a44,

        [a44]: a42,

        e: Set,

        [a43]: v29,

        __proto__: v31,

        h: a41,

    };
FuzzerInjectionPoint(61);
    ("IQpF4").repeat();
FuzzerInjectionPoint(62);
    function f71() {
FuzzerInjectionPoint(63);
        const v75 = {

            ["1000"]: "1000",

            set e(a74) {
FuzzerInjectionPoint(66);
            },

        };
FuzzerInjectionPoint(68);
        return v75;
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
    Object.defineProperty(f71, "e", { writable: true, configurable: true, enumerable: true, value: -465878.34986973205 });
FuzzerInjectionPoint(71);
    return v67;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
f40(v32, v39, v31, v37);
FuzzerInjectionPoint(74);
class C78 extends Uint32Array {

}
FuzzerInjectionPoint(76);
const v79 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(82);
f40(v30, v39, v32, v37);
FuzzerInjectionPoint(83);
f40(v30, v37, v31, v38);
FuzzerInjectionPoint(84);
const v85 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(85);
const v86 = [-16787,-1098236850];
FuzzerInjectionPoint(86);
const v87 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(87);
function F88(a90, a91) {
FuzzerInjectionPoint(88);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(89);
    this.f = a90;
FuzzerInjectionPoint(90);
    this.g = a90;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
new F88(v86, v85);
FuzzerInjectionPoint(93);
new F88(v85, v85);
FuzzerInjectionPoint(94);
const v94 = new F88(v85, v85);
FuzzerInjectionPoint(95);
[v94,v86,[v85,1e-15,0.7445986454425726,v86,-207.33561035990272],-207.33561035990272,v87];
FuzzerInjectionPoint(96);
[-207.33561035990272,v86];
FuzzerInjectionPoint(97);
const v104 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(105);
v104.exports;
FuzzerInjectionPoint(106);
gc();
FuzzerInjectionPoint(107);
let v111 = 4096;
FuzzerInjectionPoint(108);
v27[Uint8ClampedArray] = v111;
FuzzerInjectionPoint(109);
const v112 = %WasmArray();
FuzzerInjectionPoint(110);
v21[WeakMap] = v112;
FuzzerInjectionPoint(111);
v24[0];
FuzzerInjectionPoint(112);
v27[512];
FuzzerInjectionPoint(113);
({"f":v13,"length":v111,} = v24);
FuzzerInjectionPoint(114);
const v115 = %WasmArray();
FuzzerInjectionPoint(115);
a = v111;
FuzzerInjectionPoint(116);
const v121 = new Date(268435439, 268435439);
FuzzerInjectionPoint(117);
v121.getDate();
FuzzerInjectionPoint(118);
const v124 = new Set();
FuzzerInjectionPoint(119);
const v125 = [348.8277428642059];
FuzzerInjectionPoint(120);
function F126(a128, a129) {
FuzzerInjectionPoint(121);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(122);
    this.b = a129;
FuzzerInjectionPoint(123);
    this.a = a129;
FuzzerInjectionPoint(124);
    this.g = a129;
FuzzerInjectionPoint(125);
}
FuzzerInjectionPoint(126);
new F126(v124, v125);
FuzzerInjectionPoint(127);
const v135 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(128);
v135.constructor = Symbol;
FuzzerInjectionPoint(129);
v135.fill();