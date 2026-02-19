
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    toString(a5, a6) {
FuzzerInjectionPoint(3);
        let v4 = this;
FuzzerInjectionPoint(4);
        let v7;
FuzzerInjectionPoint(5);
        try { v7 = new a6(v4, "Iy2", "undefined"); } catch (e) {}
FuzzerInjectionPoint(6);
        gc();
FuzzerInjectionPoint(7);
        const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

            0x01, 0x60, 0x03, 0x7F, 0x7D, 0x7D, 0x00, 0x03, 0x01, 0x00,

            0x04, 0x01, 0x00, 0x05, 0x03, 0x01, 0x04, 0x03, 0x0D, 0x03,

            0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09,

            0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(14);
        v12.exports;
FuzzerInjectionPoint(15);
        v4 = v7;
FuzzerInjectionPoint(16);
        try { v4(-2, a6, v4, ..."undefined"); } catch (e) {}
FuzzerInjectionPoint(17);
        return v4;
FuzzerInjectionPoint(18);
    }

    static ["Iy2"] = "undefined";

    #e = -2;

    ["undefined"];

    3725208766;

    d;

    f = "undefined";

}
FuzzerInjectionPoint(26);
new C3();
FuzzerInjectionPoint(27);
const v16 = new C3();
FuzzerInjectionPoint(28);
const v17 = new C3();
FuzzerInjectionPoint(29);
new Int32Array(7);
FuzzerInjectionPoint(30);
new BigInt64Array(1000);
FuzzerInjectionPoint(31);
const v26 = new Int8Array(129);
FuzzerInjectionPoint(32);
const t37 = {};
FuzzerInjectionPoint(33);
t37.c = 1000;
FuzzerInjectionPoint(34);
const v33 = {};
FuzzerInjectionPoint(35);
v33.c = 1000;
FuzzerInjectionPoint(36);
v33.h = v17;
FuzzerInjectionPoint(37);
const v34 = {};
FuzzerInjectionPoint(38);
v34.c = 1000;
FuzzerInjectionPoint(39);
v34.h = v17;
FuzzerInjectionPoint(40);
v34.e = v16;
FuzzerInjectionPoint(41);
const v35 = {};
FuzzerInjectionPoint(42);
class C37 extends Uint32Array {

    static valueOf(a39, a40, a41, a42) {
FuzzerInjectionPoint(44);
        function f43(a44, a45) {
FuzzerInjectionPoint(45);
            function f47(a48) {
FuzzerInjectionPoint(46);
                v26[64];
FuzzerInjectionPoint(47);
                try {
FuzzerInjectionPoint(48);
                    new SharedArrayBuffer(-2);

                } catch(e51) {
FuzzerInjectionPoint(50);
                }
FuzzerInjectionPoint(51);
            }
FuzzerInjectionPoint(52);
            this.onmessage = f47;
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        const v54 = ["function",Uint32Array];
FuzzerInjectionPoint(55);
        new Worker(f43, { arguments: v54, type: "function" });
FuzzerInjectionPoint(56);
    }

    o(a58, a59) {
FuzzerInjectionPoint(58);
    }

}
FuzzerInjectionPoint(60);
try { C37.valueOf(); } catch (e) {}