
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v18 = {

        c: a3,

        [v1]: Set,

        a: v1,

        get e() {
FuzzerInjectionPoint(8);
            let v5;
FuzzerInjectionPoint(9);
            try { v5 = v1.clear(); } catch (e) {}
FuzzerInjectionPoint(10);
            function f6() {
FuzzerInjectionPoint(11);
                return f6;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            function f7(a8, a9, a10) {
FuzzerInjectionPoint(14);
                f6 * 23588;
FuzzerInjectionPoint(15);
                return f7;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f7(f7, f6, f7());
FuzzerInjectionPoint(18);
            %OptimizeFunctionOnNextCall(a3);
FuzzerInjectionPoint(19);
            return [[this,v1,a3,[Set,a3,this,v5],v1]];
FuzzerInjectionPoint(20);
        },

        [a3]: a3,

        65536: a3,

    };
FuzzerInjectionPoint(24);
    return v18;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v19 = f2(Set);
FuzzerInjectionPoint(27);
const v20 = f2(v19);
FuzzerInjectionPoint(28);
f2(v20);
FuzzerInjectionPoint(29);
const v24 = new Float32Array(3082);
FuzzerInjectionPoint(30);
let v25;
FuzzerInjectionPoint(31);
try { v25 = v24.toString(); } catch (e) {}
FuzzerInjectionPoint(32);
async function* f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(33);
    const v31 = delete v24[v19];
FuzzerInjectionPoint(34);
    await a29;
FuzzerInjectionPoint(35);
    yield v19;
FuzzerInjectionPoint(36);
    return v31;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v34 = f26(v19, v19, v19, v20);
FuzzerInjectionPoint(39);
v34.b = v34;
FuzzerInjectionPoint(40);
const v36 = 1222 >>> 1222;
FuzzerInjectionPoint(41);
const v38 = new Int32Array(1222);
FuzzerInjectionPoint(42);
128 >> 128;
FuzzerInjectionPoint(43);
new Int8Array(128);
FuzzerInjectionPoint(44);
function f43() {
FuzzerInjectionPoint(45);
    v20.__proto__ = v20;
FuzzerInjectionPoint(46);
    const v49 = {

        apply: Int8Array,

        call: f2,

        construct: f43,

        defineProperty: f2,

        get: f2,

        getOwnPropertyDescriptor: f26,

        getPrototypeOf: f26,

        has: f26,

        isExtensible: f26,

        ownKeys: f2,

        preventExtensions: f26,

        __proto__: Float32Array,

        value: v25,

        set b(a45) {
FuzzerInjectionPoint(61);
            class C46 {

                static {
FuzzerInjectionPoint(63);
                }

            }
FuzzerInjectionPoint(65);
        },

        set: f2,

        setPrototypeOf: f43,

    };
FuzzerInjectionPoint(69);
    const v51 = new Proxy(v1, v49);
FuzzerInjectionPoint(70);
    const v52 = [-6,48557,1,8,2147483647,-2,743661725,16,-55981];
FuzzerInjectionPoint(71);
    class C54 extends v51 {

        constructor(a56, a57) {
FuzzerInjectionPoint(73);
            super(v52);
FuzzerInjectionPoint(74);
            this.setUTCMonth(C54);
FuzzerInjectionPoint(75);
        }

    }
FuzzerInjectionPoint(77);
    return f43;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
function f59(a60, a61, a62) {
FuzzerInjectionPoint(80);
    return f59;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
const v65 = new Uint16Array();
FuzzerInjectionPoint(83);
const v69 = new Float64Array(1917);
FuzzerInjectionPoint(84);
function f70() {
FuzzerInjectionPoint(85);
    const v71 = { 10000: 7, ...v69 };
FuzzerInjectionPoint(86);
    return v69;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
function f73() {
FuzzerInjectionPoint(89);
    const v74 = v65.fill(4, 1917, f70);
FuzzerInjectionPoint(90);
    v74[256] -= f70;
FuzzerInjectionPoint(91);
    return v74;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
Uint32Array.toString = f73;
FuzzerInjectionPoint(94);
const v76 = new Int8Array(v36);
FuzzerInjectionPoint(95);
const v77 = v76[32];
FuzzerInjectionPoint(96);
try { v77.toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(97);
const v79 = f59?.constructor;
FuzzerInjectionPoint(98);
try { new v79(v38); } catch (e) {}
FuzzerInjectionPoint(99);
const v100 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x1E,

    0x04, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x70, 0x60, 0x00,

    0x01, 0x70, 0x60, 0x08, 0x7C, 0x7E, 0x7E, 0x7D, 0x7E, 0x7E,

    0x7E, 0x7F, 0x00, 0x60, 0x04, 0x7D, 0x7D, 0x7D, 0x7C, 0x00,

    0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30,

    0x5F, 0x76, 0x35, 0x39, 0x00, 0x00, 0x07, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72,

    0x74, 0x5F, 0x31, 0x5F, 0x76, 0x34, 0x33, 0x00, 0x01, 0x03,

    0x02, 0x01, 0x03, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05,

    0x01, 0x00, 0x0D, 0x03, 0x01, 0x00, 0x02, 0x06, 0x01, 0x00,

    0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x02, 0x03, 0x77,

    0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41,

    0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00, 0x0A,

    0x72, 0x01, 0x70, 0x0C, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E,

    0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7F,

    0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x42, 0xE4,

    0xA2, 0x02, 0x21, 0x04, 0x42, 0xAA, 0x86, 0x02, 0x21, 0x05,

    0x42, 0x7F, 0x21, 0x06, 0x42, 0x08, 0x21, 0x07, 0x42, 0xAE,

    0xEA, 0xF1, 0xF8, 0x02, 0x21, 0x08, 0x42, 0x04, 0x21, 0x09,

    0x41, 0x01, 0x21, 0x0A, 0x41, 0x80, 0x80, 0x7C, 0x21, 0x0B,

    0x41, 0xEA, 0x06, 0x21, 0x0C, 0x43, 0x00, 0x00, 0x80, 0xFF,

    0x21, 0x0D, 0x43, 0xC3, 0x0A, 0x02, 0x41, 0x21, 0x0E, 0x43,

    0xC5, 0xF8, 0xF2, 0xC2, 0x21, 0x0F, 0x20, 0x03, 0x20, 0x06,

    0x20, 0x08, 0x20, 0x0D, 0x20, 0x06, 0x20, 0x08, 0x20, 0x05,

    0x20, 0x0B, 0x08, 0x00, 0x0B,

])),

{ imports: {

    import_0_v59: f59,

    import_1_v43: f43,

} });