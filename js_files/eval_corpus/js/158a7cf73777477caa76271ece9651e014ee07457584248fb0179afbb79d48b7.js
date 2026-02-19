
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-190.6721810475549,606.4549463396834,439215.45461199945,0.11130909035155756];
FuzzerInjectionPoint(2);
const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(8);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(9);
    v1[4] = Int16Array;
FuzzerInjectionPoint(10);
    class C7 {

    }
FuzzerInjectionPoint(12);
    const v8 = /W/dsgi;
FuzzerInjectionPoint(13);
    const v9 = {};
FuzzerInjectionPoint(14);
    v9.constructor.getOwnPropertyDescriptors(v1);
FuzzerInjectionPoint(15);
    function F12(a14, a15, a16) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        a15.g = a15;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v17 = new F12(v8, v8);
FuzzerInjectionPoint(20);
    const t23 = v17.constructor;
FuzzerInjectionPoint(21);
    new t23(v0, C7);
FuzzerInjectionPoint(22);
    const t25 = v17.constructor;
FuzzerInjectionPoint(23);
    const v21 = new t25(v9, v9);
FuzzerInjectionPoint(24);
    const t27 = v21.constructor;
FuzzerInjectionPoint(25);
    new t27(v17, v21);
FuzzerInjectionPoint(26);
    return a4;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v24 = f2();
FuzzerInjectionPoint(29);
const v25 = f2();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(31);
f2(v25, f2, v24);