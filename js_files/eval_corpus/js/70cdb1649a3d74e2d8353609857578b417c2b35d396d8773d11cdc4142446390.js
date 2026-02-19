
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = v1.indexOf(v1, v1);
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a5 ?? a5;
FuzzerInjectionPoint(5);
    -(a4 ?? a4);
FuzzerInjectionPoint(6);
    const v10 = a4 ?? a4;
FuzzerInjectionPoint(7);
    v10 ^ v10;
FuzzerInjectionPoint(8);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(9);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(11);
        v13[v14];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v10 ?? v10;
FuzzerInjectionPoint(14);
    const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(20);
    const v18 = a6 ?? a6;
FuzzerInjectionPoint(21);
    v18 ?? v18;
FuzzerInjectionPoint(22);
    const v23 = {

        [a4](a21, a22) {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v23.h = v23;
FuzzerInjectionPoint(27);
    v23.c = v23;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f3(f3(v2), v2, Uint16Array);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(31);
f3(v1, v1, v1);