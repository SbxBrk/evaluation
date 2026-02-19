
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(ab|cde)abc+/mdvgiy;
FuzzerInjectionPoint(2);
const v3 = new Uint16Array();
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    a5 >> a5;
FuzzerInjectionPoint(5);
    a7 ?? a7;
FuzzerInjectionPoint(6);
    a5--;
FuzzerInjectionPoint(7);
    a7 ?? a7;
FuzzerInjectionPoint(8);
    const v12 = a6 ?? a6;
FuzzerInjectionPoint(9);
    v12 ?? v12;
FuzzerInjectionPoint(10);
    const v14 = v12 ?? v12;
FuzzerInjectionPoint(11);
    v14 ?? v14;
FuzzerInjectionPoint(12);
    const v16 = v14 ?? v14;
FuzzerInjectionPoint(13);
    v16 ?? v16;
FuzzerInjectionPoint(14);
    const v18 = a5 ?? a5;
FuzzerInjectionPoint(15);
    -v18;
FuzzerInjectionPoint(16);
    const v20 = a5 ?? a5;
FuzzerInjectionPoint(17);
    let v21 = v20 >>> v20;
FuzzerInjectionPoint(18);
    v21--;
FuzzerInjectionPoint(19);
    v20 ^ v20;
FuzzerInjectionPoint(20);
    try { new Uint8Array(2, v18, v1); } catch (e) {}
FuzzerInjectionPoint(21);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(22);
    const v26 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    v26[3];
FuzzerInjectionPoint(24);
    let v28;
FuzzerInjectionPoint(25);
    try { v28 = v26.every(); } catch (e) {}
FuzzerInjectionPoint(26);
    v28 ?? v28;
FuzzerInjectionPoint(27);
    for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(28);
        const v31 = v26[v30];
FuzzerInjectionPoint(29);
        v31 | v31;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v33 = v20 ?? v20;
FuzzerInjectionPoint(32);
    v33 - v33;
FuzzerInjectionPoint(33);
    const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(39);
    const v36 = a7 ?? a7;
FuzzerInjectionPoint(40);
    v36 ?? v36;
FuzzerInjectionPoint(41);
    const v38 = v36 ?? v36;
FuzzerInjectionPoint(42);
    v38 ?? v38;
FuzzerInjectionPoint(43);
    v38 ?? v38;
FuzzerInjectionPoint(44);
    const v44 = {

        [a5](a42, a43) {
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    v44.f = v44;
FuzzerInjectionPoint(49);
    v44.h = v44;
FuzzerInjectionPoint(50);
    v21.c = v44;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v46 = f4(f4(v3), Uint16Array, v1);
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(54);
f4(f4, v46, Uint16Array);