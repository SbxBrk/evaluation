
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [f0];
FuzzerInjectionPoint(4);
const v3 = [[f0,v1,v1,f0],f0,v1];
FuzzerInjectionPoint(5);
v3[2] = v3;
FuzzerInjectionPoint(6);
class C4 {

    #c;

    set a(a6) {
FuzzerInjectionPoint(9);
        Math.clz32(a6);
FuzzerInjectionPoint(10);
        2 ^ a6;
FuzzerInjectionPoint(11);
        const v12 = 16 % 16;
FuzzerInjectionPoint(12);
        ~(v12 & a6);
FuzzerInjectionPoint(13);
        v12.expm1(v12);
FuzzerInjectionPoint(14);
        a6 % 2;
FuzzerInjectionPoint(15);
    }

    g = v1;

    static 182;

}
FuzzerInjectionPoint(19);
const v17 = new C4();
FuzzerInjectionPoint(20);
const v18 = new C4();
FuzzerInjectionPoint(21);
v18.g;
FuzzerInjectionPoint(22);
const v20 = new C4();
FuzzerInjectionPoint(23);
try { new WeakMap(); } catch (e) {}
FuzzerInjectionPoint(24);
const v23 = new WeakMap();
FuzzerInjectionPoint(25);
const v24 = v23?.constructor;
FuzzerInjectionPoint(26);
try { new v24(); } catch (e) {}
FuzzerInjectionPoint(27);
function f26(a27, a28, a29) {
FuzzerInjectionPoint(28);
    a27.g = a27;
FuzzerInjectionPoint(29);
    const v41 = {

        c: v3,

        toString(a31, a32) {
FuzzerInjectionPoint(32);
            new Set();
FuzzerInjectionPoint(33);
            a31 -= v20;
FuzzerInjectionPoint(34);
            return WeakMap;
FuzzerInjectionPoint(35);
        },

        [f0]: v1,

        valueOf(a36, a37) {
FuzzerInjectionPoint(38);
            /\ud808\udf45*/musiy;
FuzzerInjectionPoint(39);
            /foo(?!bar)baz/vsgy;
FuzzerInjectionPoint(40);
            const t0 = /[^123]+/muds;
FuzzerInjectionPoint(41);
            t0[5] ^= a27;
FuzzerInjectionPoint(42);
            return a27;
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    try { v41.valueOf(a28, v18); } catch (e) {}
FuzzerInjectionPoint(46);
    return v41;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f26.name;
FuzzerInjectionPoint(49);
f26(v18, C4, v17);
FuzzerInjectionPoint(50);
f26(v23, v20, v20);
FuzzerInjectionPoint(51);
f26(C4, v18, v23);
FuzzerInjectionPoint(52);
new Int8Array(5);
FuzzerInjectionPoint(53);
new Int8Array(5);
FuzzerInjectionPoint(54);
256 % 256;
FuzzerInjectionPoint(55);
new Float64Array(256);
FuzzerInjectionPoint(56);
const v57 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(57);
const v58 = [-16787,-1098236850];
FuzzerInjectionPoint(58);
const v59 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(59);
function F60(a62, a63) {
FuzzerInjectionPoint(60);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(61);
    try { a62.reduce(this); } catch (e) {}
FuzzerInjectionPoint(62);
    this.f = a62;
FuzzerInjectionPoint(63);
    this.g = a62;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
try { F60.bind(256); } catch (e) {}
FuzzerInjectionPoint(66);
new F60(v58, v57);
FuzzerInjectionPoint(67);
new C4(v57, v57);
FuzzerInjectionPoint(68);
const v68 = new F60(v57, v57);
FuzzerInjectionPoint(69);
-207.33561035990272 * -207.33561035990272;
FuzzerInjectionPoint(70);
const v74 = [v68,v58,[v57,1e-15,0.7445986454425726,v58,-207.33561035990272],-207.33561035990272,v59];
FuzzerInjectionPoint(71);
try { v74.flat(); } catch (e) {}
FuzzerInjectionPoint(72);
[-207.33561035990272,v58];
FuzzerInjectionPoint(73);
const v80 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(81);
v80.b = v80;
FuzzerInjectionPoint(82);
const v81 = v80.exports;
FuzzerInjectionPoint(83);
v81.g = v81;
FuzzerInjectionPoint(84);
gc();