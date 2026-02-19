
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint16Array.c = this;
FuzzerInjectionPoint(2);
new Uint8ClampedArray(256);
FuzzerInjectionPoint(3);
new Float32Array();
FuzzerInjectionPoint(4);
const v15 = ("maxByteLength").toUpperCase();
FuzzerInjectionPoint(5);
10 >= "maxByteLength";
FuzzerInjectionPoint(6);
class C19 {

    static {
FuzzerInjectionPoint(8);
        super[v15];
FuzzerInjectionPoint(9);
        const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(15);
        const v26 = { execution: "async", type: "major" };
FuzzerInjectionPoint(16);
        gc();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new Uint8Array();
FuzzerInjectionPoint(20);
let v30 = undefined;
FuzzerInjectionPoint(21);
function f31(a32, a33) {
FuzzerInjectionPoint(22);
    return a33;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f31();
FuzzerInjectionPoint(25);
v30 = {};
FuzzerInjectionPoint(26);
[-865879.4747004735];
FuzzerInjectionPoint(27);
function f37() {
FuzzerInjectionPoint(28);
    const v38 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(29);
    for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(30);
        v38[v40];
FuzzerInjectionPoint(31);
        [];
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    Symbol();
FuzzerInjectionPoint(34);
    const v47 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(35);
    v47[0] = this;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f37();
FuzzerInjectionPoint(38);
f37();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(40);
f37();