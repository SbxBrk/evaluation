
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #o(a5) {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 10; v6++) {
FuzzerInjectionPoint(4);
            this["p" + v6] = v6;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }

    constructor(a10) {
FuzzerInjectionPoint(9);
        try { new h(-9223372036854775807); } catch (e) {}
FuzzerInjectionPoint(10);
        const v14 = {};
FuzzerInjectionPoint(11);
        const v18 = {

            [-6.87249997876672](a16, a17) {
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        gc();
FuzzerInjectionPoint(16);
    }

    d = -6.87249997876672;

    static h = -6.87249997876672;

    [-9223372036854775807];

}
FuzzerInjectionPoint(21);
const v20 = new C3();
FuzzerInjectionPoint(22);
new C3(v20);
FuzzerInjectionPoint(23);
function f25(a26, a27) {
FuzzerInjectionPoint(24);
    a26.search(f25);
FuzzerInjectionPoint(25);
    const v32 = {

        [129](a30, a31) {
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    return a26;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f25("-23750");
FuzzerInjectionPoint(32);
new Int8Array(4096);
FuzzerInjectionPoint(33);
new BigInt64Array(64);
FuzzerInjectionPoint(34);
function f46(a47) {
FuzzerInjectionPoint(35);
    function f48() {
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
Uint32Array.g = Uint32Array;
FuzzerInjectionPoint(39);
new Float32Array([Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851]);
FuzzerInjectionPoint(40);
const v55 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x0A, 0x01, 0x7F, 0x00, 0x41, 0xFF, 0xFF, 0xFF, 0xFF,

    0x07, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));