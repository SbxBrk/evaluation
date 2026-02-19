
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

        0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

        0x01, 0x6F, 0x02, 0x2D, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

        0x5F, 0x30, 0x5F, 0x76, 0x32, 0x00, 0x00, 0x07, 0x69, 0x6D,

        0x70, 0x6F, 0x72, 0x74, 0x73, 0x0B, 0x69, 0x6D, 0x70, 0x6F,

        0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x00, 0x01, 0x03,

        0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x06,

        0x01, 0x05, 0x01, 0xD0, 0xC0, 0x0F, 0x06, 0x01, 0x00, 0x07,

        0x07, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D,

        0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00,

        0x01, 0x01, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v2: f2,

        import_1_v1: f1,

    } });
FuzzerInjectionPoint(24);
    let v9 = -1024;
FuzzerInjectionPoint(25);
    const v28 = {

        h: 83.05891337575599,

        m(a13, a14) {
FuzzerInjectionPoint(28);
            this[83.05891337575599];
FuzzerInjectionPoint(29);
            a14 === "boolean";
FuzzerInjectionPoint(30);
            v9++;
FuzzerInjectionPoint(31);
            Math.atan2();
FuzzerInjectionPoint(32);
            Math.sinh();
FuzzerInjectionPoint(33);
            Math.atan2();
FuzzerInjectionPoint(34);
            try {
FuzzerInjectionPoint(35);
                super.o();
FuzzerInjectionPoint(36);
            } catch(e27) {
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            v8.g = 2.2262478792180034e+307;
FuzzerInjectionPoint(39);
            return f0;
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    v28.m(-1e-15);
FuzzerInjectionPoint(43);
    return v28;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f0();
FuzzerInjectionPoint(46);
f0();
FuzzerInjectionPoint(47);
/BP/musgiy.sticky;
FuzzerInjectionPoint(48);
/0L\w|\d?/mugiy;
FuzzerInjectionPoint(49);
/[jfoo(?<!bar)baz]/udsy;
FuzzerInjectionPoint(50);
new Int32Array(9);
FuzzerInjectionPoint(51);
203 >> 203;
FuzzerInjectionPoint(52);
new Int16Array(f0);
FuzzerInjectionPoint(53);
Math.expm1();
FuzzerInjectionPoint(54);
class C49 extends WeakSet {

}
FuzzerInjectionPoint(56);
9 - 9;
FuzzerInjectionPoint(57);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(58);
447 & 447;
FuzzerInjectionPoint(59);
try { BigUint64Array(Float32Array, 203, 203); } catch (e) {}
FuzzerInjectionPoint(60);
57661 >> 57661;
FuzzerInjectionPoint(61);
1000 + 1000;
FuzzerInjectionPoint(62);
-2147483648 < -2147483648;