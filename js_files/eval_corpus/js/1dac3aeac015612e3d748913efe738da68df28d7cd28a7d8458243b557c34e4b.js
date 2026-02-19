
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
new Uint8Array(4);
FuzzerInjectionPoint(3);
new Int16Array(256);
FuzzerInjectionPoint(4);
new Float32Array(944);
FuzzerInjectionPoint(5);
const v16 = {

    o(a11, a12, a13) {
FuzzerInjectionPoint(7);
        "-767161113" >> "-767161113";
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
class C19 {

}
FuzzerInjectionPoint(12);
class C20 extends C19 {

    constructor(a22, a23) {
FuzzerInjectionPoint(14);
        super();
FuzzerInjectionPoint(15);
        const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0A, 0x01, 0x7E, 0x01, 0x42, 0x80, 0x80, 0x80, 0x80,

            0x08, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03,

            0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
new Int32Array(92);
FuzzerInjectionPoint(25);
new Float64Array(3);
FuzzerInjectionPoint(26);
new BigInt64Array(1403);
FuzzerInjectionPoint(27);
const v34 = new BigUint64Array();
FuzzerInjectionPoint(28);
const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(34);
function f36(a37, a38) {
FuzzerInjectionPoint(35);
    v34[3765] = a37;
FuzzerInjectionPoint(36);
    function f41(a42) {
FuzzerInjectionPoint(37);
        return Uint8ClampedArray;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    function f43(a44) {
FuzzerInjectionPoint(40);
        const v46 = new BigUint64Array(a44, 128, a44);
FuzzerInjectionPoint(41);
        v46.toString = f41;
FuzzerInjectionPoint(42);
        try { v46.fill(v46); } catch (e) {}
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    return a37;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
v35.constructor = f36;
FuzzerInjectionPoint(47);
const v48 = v35.constructor;
FuzzerInjectionPoint(48);
try { v48(); } catch (e) {}
FuzzerInjectionPoint(49);
const v50 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(50);
v0.concat(v50, v50, v0, v50.flat());
FuzzerInjectionPoint(51);
new Uint32Array(16);