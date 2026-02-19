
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
class C4 {

    #c;

    set a(a6) {
FuzzerInjectionPoint(8);
        Math.clz32(a6);
FuzzerInjectionPoint(9);
        2 ^ a6;
FuzzerInjectionPoint(10);
        const v12 = 16 % 16;
FuzzerInjectionPoint(11);
        ~(v12 & a6);
FuzzerInjectionPoint(12);
        v12.expm1(v12);
FuzzerInjectionPoint(13);
        a6 % 2;
FuzzerInjectionPoint(14);
    }

    g = v1;

    static 182;

}
FuzzerInjectionPoint(18);
const v17 = new C4();
FuzzerInjectionPoint(19);
const v18 = new C4();
FuzzerInjectionPoint(20);
const v19 = new C4();
FuzzerInjectionPoint(21);
const v21 = new WeakMap();
FuzzerInjectionPoint(22);
function f22(a23, a24, a25) {
FuzzerInjectionPoint(23);
    const v37 = {

        c: v3,

        toString(a27, a28) {
FuzzerInjectionPoint(26);
            new Set();
FuzzerInjectionPoint(27);
            a27 -= v19;
FuzzerInjectionPoint(28);
            return WeakMap;
FuzzerInjectionPoint(29);
        },

        [f0]: v1,

        valueOf(a32, a33) {
FuzzerInjectionPoint(32);
            /\ud808\udf45*/musiy;
FuzzerInjectionPoint(33);
            /foo(?!bar)baz/vsgy;
FuzzerInjectionPoint(34);
            const t0 = /[^123]+/muds;
FuzzerInjectionPoint(35);
            t0[5] ^= a23;
FuzzerInjectionPoint(36);
            return a23;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return v37;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f22(v18, C4, v17);
FuzzerInjectionPoint(42);
f22(v21, v19, v19);
FuzzerInjectionPoint(43);
f22(C4, v18, v21);
FuzzerInjectionPoint(44);
new Int8Array(5);
FuzzerInjectionPoint(45);
new Int8Array(5);
FuzzerInjectionPoint(46);
new Float64Array(256);
FuzzerInjectionPoint(47);
const v50 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(48);
const v51 = [-16787,-1098236850];
FuzzerInjectionPoint(49);
const v52 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(50);
function F53(a55, a56) {
FuzzerInjectionPoint(51);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
    this.f = a55;
FuzzerInjectionPoint(53);
    this.g = a55;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
new F53(v51, v50);
FuzzerInjectionPoint(56);
new C4(v50, v50);
FuzzerInjectionPoint(57);
const v59 = new F53(v50, v50);
FuzzerInjectionPoint(58);
[v59,v51,[v50,1e-15,0.7445986454425726,v51,-207.33561035990272],-207.33561035990272,v52];
FuzzerInjectionPoint(59);
[-207.33561035990272,v51];
FuzzerInjectionPoint(60);
const v69 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(68);
v69.exports;
FuzzerInjectionPoint(69);
gc();