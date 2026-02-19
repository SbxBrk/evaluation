
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1024);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(257);
FuzzerInjectionPoint(3);
const v8 = new Int8Array(2927);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return Int16Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10(a11, a12) {
FuzzerInjectionPoint(8);
    const v19 = {

        get a() {
FuzzerInjectionPoint(10);
            const v17 = super.e;
FuzzerInjectionPoint(11);
            function f18() {
FuzzerInjectionPoint(12);
                return v17;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return v8;
FuzzerInjectionPoint(15);
        },

        [v5]: 2927,

    };
FuzzerInjectionPoint(18);
    return v19;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f10(257, Int8Array);
FuzzerInjectionPoint(21);
f10(257, Int16Array);
FuzzerInjectionPoint(22);
f10(257, f10);
FuzzerInjectionPoint(23);
function f23() {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function f24(a25) {
FuzzerInjectionPoint(26);
    f10 ??= a25;
FuzzerInjectionPoint(27);
    return -7.286270863620583;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f23.toString = f24;
FuzzerInjectionPoint(30);
const v29 = [f23];
FuzzerInjectionPoint(31);
const v31 = [[f23,v29,v29,f23],f23,v29];
FuzzerInjectionPoint(32);
v31[2] = v31;
FuzzerInjectionPoint(33);
class C32 {

    #c;

    set a(a34) {
FuzzerInjectionPoint(36);
        Math.clz32(a34);
FuzzerInjectionPoint(37);
        2 ^ a34;
FuzzerInjectionPoint(38);
        const v40 = 16 % 16;
FuzzerInjectionPoint(39);
        ~(v40 & a34);
FuzzerInjectionPoint(40);
        v40.expm1(v40);
FuzzerInjectionPoint(41);
        a34 % 2;
FuzzerInjectionPoint(42);
        ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor.fromAsync(Date);
FuzzerInjectionPoint(43);
    }

    g = v29;

    static 182;

}
FuzzerInjectionPoint(47);
function f49(a50) {
FuzzerInjectionPoint(48);
    class C52 {

        static [42222];

    }
FuzzerInjectionPoint(51);
    return 257;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
C32.toString = f49;
FuzzerInjectionPoint(54);
const v53 = new C32();
FuzzerInjectionPoint(55);
const v54 = new C32();
FuzzerInjectionPoint(56);
function f55() {
FuzzerInjectionPoint(57);
    new Uint8ClampedArray(2927);
FuzzerInjectionPoint(58);
    return v2;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
v54.valueOf = f55;
FuzzerInjectionPoint(61);
v54.g;
FuzzerInjectionPoint(62);
const v59 = new C32();
FuzzerInjectionPoint(63);
try { new WeakMap(); } catch (e) {}
FuzzerInjectionPoint(64);
const v62 = new WeakMap();
FuzzerInjectionPoint(65);
v62.g = v54;
FuzzerInjectionPoint(66);
const v63 = v62?.constructor;
FuzzerInjectionPoint(67);
try { new v63(); } catch (e) {}
FuzzerInjectionPoint(68);
function f65(a66, a67, a68) {
FuzzerInjectionPoint(69);
    a66.g = a66;
FuzzerInjectionPoint(70);
    const v80 = {

        c: v31,

        toString(a70, a71) {
FuzzerInjectionPoint(73);
            new Set();
FuzzerInjectionPoint(74);
            a70 -= v59;
FuzzerInjectionPoint(75);
            return WeakMap;
FuzzerInjectionPoint(76);
        },

        [f23]: v29,

        valueOf(a75, a76) {
FuzzerInjectionPoint(79);
            /\ud808\udf45*/musiy;
FuzzerInjectionPoint(80);
            /foo(?!bar)baz/vsgy;
FuzzerInjectionPoint(81);
            const t0 = /[^123]+/muds;
FuzzerInjectionPoint(82);
            t0[5] ^= a66;
FuzzerInjectionPoint(83);
            return a66;
FuzzerInjectionPoint(84);
        },

    };
FuzzerInjectionPoint(86);
    try { v80.valueOf(a67, v54); } catch (e) {}
FuzzerInjectionPoint(87);
    return v80;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
f65.name;
FuzzerInjectionPoint(90);
f65(v54, C32, v53);
FuzzerInjectionPoint(91);
f65(v62, v59, v59);
FuzzerInjectionPoint(92);
f65(C32, v54, v62);
FuzzerInjectionPoint(93);
new Int8Array(5);
FuzzerInjectionPoint(94);
new Int8Array(5);
FuzzerInjectionPoint(95);
256 % 256;
FuzzerInjectionPoint(96);
new Float64Array(256);
FuzzerInjectionPoint(97);
const v96 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(98);
const v97 = [-16787,-1098236850];
FuzzerInjectionPoint(99);
const v98 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(100);
function F99(a101, a102) {
FuzzerInjectionPoint(101);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(102);
    this.f = a101;
FuzzerInjectionPoint(103);
    try { a101.reduce(this); } catch (e) {}
FuzzerInjectionPoint(104);
    this.f = a101;
FuzzerInjectionPoint(105);
    this.g = a101;
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
try { F99.bind(256); } catch (e) {}
FuzzerInjectionPoint(108);
new F99(v97, v96);
FuzzerInjectionPoint(109);
new C32(v96, v96);
FuzzerInjectionPoint(110);
const v107 = new F99(v96, v96);
FuzzerInjectionPoint(111);
-207.33561035990272 * -207.33561035990272;
FuzzerInjectionPoint(112);
const v113 = [v107,v97,[v96,1e-15,0.7445986454425726,v97,-207.33561035990272],-207.33561035990272,v98];
FuzzerInjectionPoint(113);
try { v113.flat(); } catch (e) {}
FuzzerInjectionPoint(114);
[-207.33561035990272,v97];
FuzzerInjectionPoint(115);
const v119 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(123);
v119.b = v119;
FuzzerInjectionPoint(124);
v119.b = v119;
FuzzerInjectionPoint(125);
const v120 = v119.exports;
FuzzerInjectionPoint(126);
v120.g = v120;
FuzzerInjectionPoint(127);
gc();