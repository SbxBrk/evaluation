
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1,1621533127];
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v7 = {

        get b() {
FuzzerInjectionPoint(5);
            return -15;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    try { v7.toString(-15); } catch (e) {}
FuzzerInjectionPoint(9);
    v7.f = 129;
FuzzerInjectionPoint(10);
    v7.f = -11;
FuzzerInjectionPoint(11);
    function f9() {
FuzzerInjectionPoint(12);
        return -11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f10(a11) {
FuzzerInjectionPoint(15);
        return a11;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(v7, 65536, { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(18);
    v7.f = v7;
FuzzerInjectionPoint(19);
    class C12 {

        static {
FuzzerInjectionPoint(21);
            function f14() {
FuzzerInjectionPoint(22);
                return f14;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            function f15(a16) {
FuzzerInjectionPoint(25);
                return C12;
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            Object.defineProperty(this, -2, { enumerable: true, get: f14, set: f15 });
FuzzerInjectionPoint(28);
        }

    }
FuzzerInjectionPoint(30);
    let v17;
FuzzerInjectionPoint(31);
    try { v17 = new C12(); } catch (e) {}
FuzzerInjectionPoint(32);
    const t31 = v17?.constructor;
FuzzerInjectionPoint(33);
    new t31(f4, -15);
FuzzerInjectionPoint(34);
    const v21 = new Map();
FuzzerInjectionPoint(35);
    try { v21.set(C12, v7); } catch (e) {}
FuzzerInjectionPoint(36);
    function f25(a26) {
FuzzerInjectionPoint(37);
        const v29 = {

            f: a26,

            [-4294967295](a28) {
FuzzerInjectionPoint(40);
            },

        };
FuzzerInjectionPoint(42);
        const v30 = v29.toString(f25);
FuzzerInjectionPoint(43);
        try { v30.valueOf(); } catch (e) {}
FuzzerInjectionPoint(44);
        return a26;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f25(127);
FuzzerInjectionPoint(47);
    f25(127);
FuzzerInjectionPoint(48);
    f25(-4294967295);
FuzzerInjectionPoint(49);
    const v35 = [2.0,-1000000000000.0,NaN,-3.5201977056651312,-2.220446049250313e-16,-2.0,0.6931550841903995,1.7976931348623157e+308];
FuzzerInjectionPoint(50);
    try { v35.findLastIndex(v0); } catch (e) {}
FuzzerInjectionPoint(51);
    const v37 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(52);
    let v38;
FuzzerInjectionPoint(53);
    try { v38 = v37.copyWithin(-15, v17, -15); } catch (e) {}
FuzzerInjectionPoint(54);
    [0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307];
FuzzerInjectionPoint(55);
    const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(61);
    return v38;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f4();
FuzzerInjectionPoint(64);
const v42 = f4();
FuzzerInjectionPoint(65);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(66);
f4(v42);