
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v15 = {

        __proto__: -4294967295,

        a: -4294967295,

        a: -163530867,

        65536: 127,

        f: a4,

        [-4294967295](a6) {
FuzzerInjectionPoint(9);
            new Uint32Array(257);
FuzzerInjectionPoint(10);
            new Uint32Array(1263);
FuzzerInjectionPoint(11);
            new Uint8ClampedArray(127, a4);
FuzzerInjectionPoint(12);
            return 1263;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    let v16;
FuzzerInjectionPoint(16);
    try { v16 = v15.toString(f3); } catch (e) {}
FuzzerInjectionPoint(17);
    try { v16.padStart(a4); } catch (e) {}
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v18;
FuzzerInjectionPoint(21);
try { v18 = f3(-163530867, 127); } catch (e) {}
FuzzerInjectionPoint(22);
v18[65536] = v18;
FuzzerInjectionPoint(23);
const v19 = f3(127);
FuzzerInjectionPoint(24);
v19[65536];
FuzzerInjectionPoint(25);
f3(127, v19, v19)[65536];
FuzzerInjectionPoint(26);
f3(-4294967295, -163530867, f3, v18);
FuzzerInjectionPoint(27);
[2.0,-1000000000000.0,NaN,-3.5201977056651312,-2.220446049250313e-16,-2.0,0.6931550841903995,1.7976931348623157e+308];
FuzzerInjectionPoint(28);
const v25 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(29);
const v26 = [0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307];
FuzzerInjectionPoint(30);
try { v26.copyWithin(127, v25); } catch (e) {}
FuzzerInjectionPoint(31);
function f28() {
FuzzerInjectionPoint(32);
    return v25;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v29 = f28?.type;
FuzzerInjectionPoint(35);
v29 ?? v29;
FuzzerInjectionPoint(36);
let v31;
FuzzerInjectionPoint(37);
try { v31 = new v29(); } catch (e) {}
FuzzerInjectionPoint(38);
v31 ?? v31;
FuzzerInjectionPoint(39);
-45809 + -45809;
FuzzerInjectionPoint(40);
const v36 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x06, 0x01, 0x7F, 0x01, 0x41, 0x08, 0x0B, 0x07, 0x07,

    0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])));