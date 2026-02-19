
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = {};
FuzzerInjectionPoint(7);
const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(13);
const v7 = {};
FuzzerInjectionPoint(14);
function f8() {
FuzzerInjectionPoint(15);
    const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(16);
    const v10 = {};
FuzzerInjectionPoint(17);
    new SharedArrayBuffer();
FuzzerInjectionPoint(18);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(19);
        v9[v13];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    new Int8Array();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f8();
FuzzerInjectionPoint(24);
f8();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(26);
f8();