
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = Float64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F1(F1, Float64Array, Float64Array, F1);
FuzzerInjectionPoint(6);
const v8 = v7.g;
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(8);
const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(14);
function f15(a16, a17) {
FuzzerInjectionPoint(15);
    const v19 = new Int32Array(v13);
FuzzerInjectionPoint(16);
    function f20(a21, a22) {
FuzzerInjectionPoint(17);
        return F1;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f20[Symbol.species] = v8;
FuzzerInjectionPoint(20);
    v19.constructor = f20;
FuzzerInjectionPoint(21);
    v19.slice();
FuzzerInjectionPoint(22);
    return 2938;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v14.constructor = f15;
FuzzerInjectionPoint(25);
const t28 = v14.constructor;
FuzzerInjectionPoint(26);
t28();