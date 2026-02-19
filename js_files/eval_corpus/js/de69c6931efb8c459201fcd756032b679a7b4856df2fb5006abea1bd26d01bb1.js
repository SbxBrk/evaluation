
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    const v28 = {

        f: a9,

        [0.6187837041962528](a12, a13, a14) {
FuzzerInjectionPoint(5);
            return !2147483647;
FuzzerInjectionPoint(6);
        },

        __proto__: a10,

        valueOf(a17, a18) {
FuzzerInjectionPoint(9);
            new Float64Array(126);
FuzzerInjectionPoint(10);
            new Int32Array(1024);
FuzzerInjectionPoint(11);
            new Float32Array(4);
FuzzerInjectionPoint(12);
            return a10;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v28;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v29 = f6(2147483647, -2, 2.2250738585072014e-308, 1.6773627651701528e+308);
FuzzerInjectionPoint(18);
const v30 = f6(2147483647, 268435441, 2.2250738585072014e-308, f6);
FuzzerInjectionPoint(19);
f6(268435441, 2147483647, 2.2250738585072014e-308, f6);
FuzzerInjectionPoint(20);
function F32(a34, a35) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    this.b = 0.6187837041962528;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new F32(2147483647, v30);
FuzzerInjectionPoint(25);
new F32(2147483647, v29);
FuzzerInjectionPoint(26);
new F32(268435441, v30);
FuzzerInjectionPoint(27);
new BigUint64Array(8);
FuzzerInjectionPoint(28);
const v44 = new BigInt64Array(3541);
FuzzerInjectionPoint(29);
new Float32Array(8);
FuzzerInjectionPoint(30);
const v48 = [0.8182130162868084,1.0,1e-15,0.06656825650661258];
FuzzerInjectionPoint(31);
const v49 = [-1000000.0];
FuzzerInjectionPoint(32);
const v50 = [-709.6810226161535,3.0,462387.2236462799,2.220446049250313e-16,207.55466480883547];
FuzzerInjectionPoint(33);
const v52 = new WeakSet();
FuzzerInjectionPoint(34);
function f53() {
FuzzerInjectionPoint(35);
    return v50;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
class C54 {

    static 1000;

    constructor(a56, a57) {
FuzzerInjectionPoint(40);
        try {
FuzzerInjectionPoint(41);
            v48.push(v52, a56, WeakSet, f53);
FuzzerInjectionPoint(42);
        } catch(e59) {
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
    }

    static e;

    static a = v50;

    183 = v49;

    static 4096;

}
FuzzerInjectionPoint(50);
const v60 = new C54(v49, v50);
FuzzerInjectionPoint(51);
new C54(v49, v50);
FuzzerInjectionPoint(52);
[v60,v49,v48,v60];
FuzzerInjectionPoint(53);
[v50];
FuzzerInjectionPoint(54);
[v48];
FuzzerInjectionPoint(55);
const v66 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(56);
const v67 = [348.8277428642059];
FuzzerInjectionPoint(57);
const v68 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(58);
function F69(a71, a72) {
FuzzerInjectionPoint(59);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(60);
    this.b = a72;
FuzzerInjectionPoint(61);
    this.a = a72;
FuzzerInjectionPoint(62);
    this.g = a72;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
const v73 = new F69(Set, v68);
FuzzerInjectionPoint(65);
function f74(a75, a76, a77, a78) {
FuzzerInjectionPoint(66);
    const v104 = {

        ...a76,

        g: Set,

        ...Set,

        [v68]: a76,

        a: Set,

        toString(a80, a81, a82, a83) {
FuzzerInjectionPoint(73);
            a76.valueOf = a78;
FuzzerInjectionPoint(74);
            function f86(a87) {
FuzzerInjectionPoint(75);
                const v91 = {

                    g: a87,

                    toString(a89, a90) {
FuzzerInjectionPoint(78);
                        return a87;
FuzzerInjectionPoint(79);
                    },

                    ["d"]: "length",

                    6: a87,

                    65537: a87,

                    c: BigUint64Array,

                    h: v73,

                    e: a87,

                    1073741825: v44,

                    d: v44,

                    h: a87,

                };
FuzzerInjectionPoint(90);
                return v91;
FuzzerInjectionPoint(91);
            }
FuzzerInjectionPoint(92);
            const v92 = f86();
FuzzerInjectionPoint(93);
            function f93() {
FuzzerInjectionPoint(94);
                return this;
FuzzerInjectionPoint(95);
            }
FuzzerInjectionPoint(96);
            f6 >= v52;
FuzzerInjectionPoint(97);
            a81 && f86;
FuzzerInjectionPoint(98);
            const v96 = f86(v92);
FuzzerInjectionPoint(99);
            function f97(a98, a99, a100, a101) {
FuzzerInjectionPoint(100);
                return { ...v92, __proto__: v96, 3050677988: a98 };
FuzzerInjectionPoint(101);
            }
FuzzerInjectionPoint(102);
            f97(v96, v96, "length", "length");
FuzzerInjectionPoint(103);
            return a83;
FuzzerInjectionPoint(104);
        },

        ...a78,

        e: Set,

        [a77]: Set,

        __proto__: v67,

        h: a75,

    };
FuzzerInjectionPoint(111);
    return v104;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
f74(v68, v73, v67, v68);
FuzzerInjectionPoint(114);
f74(v66, v73, v68, v68);
FuzzerInjectionPoint(115);
f74(v66, v68, v67, Set);
FuzzerInjectionPoint(116);
const v111 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(117);
const v112 = [-16787,-1098236850];
FuzzerInjectionPoint(118);
const v113 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(119);
function F114(a116, a117) {
FuzzerInjectionPoint(120);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(121);
    this.f = a116;
FuzzerInjectionPoint(122);
    this.g = a116;
FuzzerInjectionPoint(123);
}
FuzzerInjectionPoint(124);
new F114(v112, v111);
FuzzerInjectionPoint(125);
new F114(v111, v111);
FuzzerInjectionPoint(126);
const v120 = new F114(v111, v111);
FuzzerInjectionPoint(127);
[v120,v112,[v111,1e-15,0.7445986454425726,v112,-207.33561035990272],-207.33561035990272,v113];
FuzzerInjectionPoint(128);
[-207.33561035990272,v112];
FuzzerInjectionPoint(129);
const v130 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(137);
v130.exports;
FuzzerInjectionPoint(138);
const v136 = %WasmArray();
FuzzerInjectionPoint(139);
v68.length = 1;
FuzzerInjectionPoint(140);
v49.toString = v49[4294967296];
FuzzerInjectionPoint(141);
gc();