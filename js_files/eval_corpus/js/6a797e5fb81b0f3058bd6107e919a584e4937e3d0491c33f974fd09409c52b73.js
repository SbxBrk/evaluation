
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = v1.indexOf();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = a5 ?? a5;
FuzzerInjectionPoint(5);
    v7 ?? v7;
FuzzerInjectionPoint(6);
    const v9 = a4 ?? a4;
FuzzerInjectionPoint(7);
    const v10 = -v9;
FuzzerInjectionPoint(8);
    const v11 = a4 ?? a4;
FuzzerInjectionPoint(9);
    v11 >>> v11;
FuzzerInjectionPoint(10);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    try { v13.every(v9); } catch (e) {}
FuzzerInjectionPoint(12);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(13);
        v13[v15];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v11 ?? v11;
FuzzerInjectionPoint(16);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(22);
    const v22 = {

        [a4](a20, a21) {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v22.h = v22;
FuzzerInjectionPoint(27);
    return v10;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f3(v2);
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(32);
f3();