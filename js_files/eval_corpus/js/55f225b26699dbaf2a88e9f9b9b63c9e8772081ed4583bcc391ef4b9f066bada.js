
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3, a4) {
FuzzerInjectionPoint(3);
        let v2 = this;
FuzzerInjectionPoint(4);
        v2 *= a4;
FuzzerInjectionPoint(5);
        const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        function f6(a7) {
FuzzerInjectionPoint(12);
            const v8 = { ...a7 };
FuzzerInjectionPoint(13);
            return 1024;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(16);
            return a11;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

    m(a14) {
FuzzerInjectionPoint(20);
        super.h;
FuzzerInjectionPoint(21);
    }

    d = 1024;

}
FuzzerInjectionPoint(24);
const v16 = new C1();
FuzzerInjectionPoint(25);
const v17 = new C1();
FuzzerInjectionPoint(26);
const v18 = new C1();
FuzzerInjectionPoint(27);
const v20 = -v16;
FuzzerInjectionPoint(28);
v20 - 14809;
FuzzerInjectionPoint(29);
const v22 = v16 * 14809;
FuzzerInjectionPoint(30);
C1[14809] >>>= v22;
FuzzerInjectionPoint(31);
const v24 = v18.d;
FuzzerInjectionPoint(32);
class C25 {

}
FuzzerInjectionPoint(34);
const v29 = new Int32Array(10);
FuzzerInjectionPoint(35);
try {
FuzzerInjectionPoint(36);
const t0 = 4;
FuzzerInjectionPoint(37);
t0(v29);
FuzzerInjectionPoint(38);
} catch (e) {}
FuzzerInjectionPoint(39);
[4096,v16,v24,4096,v20];
FuzzerInjectionPoint(40);
[v22];
FuzzerInjectionPoint(41);
function f33() {
FuzzerInjectionPoint(42);
    return v17;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
new Int8Array(Int8Array);