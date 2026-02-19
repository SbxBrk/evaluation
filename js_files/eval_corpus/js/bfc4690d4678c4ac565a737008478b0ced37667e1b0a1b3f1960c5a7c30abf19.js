
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        toString(a4, a5) {
FuzzerInjectionPoint(4);
            for (const v6 in a4) {
FuzzerInjectionPoint(5);
                this << (this | 1.1766686630465608e+308);
FuzzerInjectionPoint(6);
                super.indexOf();
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return 1.1766686630465608e+308;
FuzzerInjectionPoint(9);
        },

        ..."d",

    };
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f0();
FuzzerInjectionPoint(15);
const v12 = f0();
FuzzerInjectionPoint(16);
const v13 = f0();
FuzzerInjectionPoint(17);
try {
FuzzerInjectionPoint(18);
    v11.toString(v12);
FuzzerInjectionPoint(19);
} catch(e16) {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v19 = new Float32Array(8);
FuzzerInjectionPoint(22);
const v21 = new Uint16Array();
FuzzerInjectionPoint(23);
const v22 = v21.indexOf(v13, 6);
FuzzerInjectionPoint(24);
function f23(a24, a25, a26) {
FuzzerInjectionPoint(25);
    a25 ?? a25;
FuzzerInjectionPoint(26);
    for (const v28 of v19) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    try {
FuzzerInjectionPoint(29);
        v13.toString(a25, 6);
FuzzerInjectionPoint(30);
    } catch(e30) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v31 = a24 ?? a24;
FuzzerInjectionPoint(33);
    const v32 = -v31;
FuzzerInjectionPoint(34);
    a24 >>> a24;
FuzzerInjectionPoint(35);
    const v34 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(36);
    try { v34.every(v31); } catch (e) {}
FuzzerInjectionPoint(37);
    for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(38);
        v34[v36];
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const v38 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(46);
    const v42 = {

        [a24](a40, a41) {
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    v42.h = v42;
FuzzerInjectionPoint(51);
    return v32;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f23(v22);
FuzzerInjectionPoint(54);
f23();
FuzzerInjectionPoint(55);
%OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(56);
f23();