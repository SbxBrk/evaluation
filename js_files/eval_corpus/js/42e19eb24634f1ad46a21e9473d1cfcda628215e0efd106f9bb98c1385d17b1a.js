
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        __proto__: -4294967295,

        a: -4294967295,

        65536: 127,

        f: a3,

        [-4294967295](a5) {
FuzzerInjectionPoint(8);
            return 1263;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7.toString(f2);
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(127)[65536];
FuzzerInjectionPoint(15);
f2(127);
FuzzerInjectionPoint(16);
f2(-4294967295);
FuzzerInjectionPoint(17);
[2.0,-1000000000000.0,NaN,-3.5201977056651312,-2.220446049250313e-16,-2.0,0.6931550841903995,1.7976931348623157e+308];
FuzzerInjectionPoint(18);
const v14 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(19);
[0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307];
FuzzerInjectionPoint(20);
function f16() {
FuzzerInjectionPoint(21);
    return v14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v17 = f16.toString;
FuzzerInjectionPoint(24);
try { new v17(); } catch (e) {}
FuzzerInjectionPoint(25);
-45809 + -45809;
FuzzerInjectionPoint(26);
const v21 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));