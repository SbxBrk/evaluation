
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    #e;

    static [-1] = "unicode";

    #f;

}
FuzzerInjectionPoint(6);
const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

    0x00, 0x09, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(12);
v10.exports;
FuzzerInjectionPoint(13);
const v14 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(14);
for (let i17 = 0; i17 < 5; i17++) {
FuzzerInjectionPoint(15);
    v14.__proto__ = Uint32Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f24() {
FuzzerInjectionPoint(18);
    ({ a: -4294967295 }).a;
FuzzerInjectionPoint(19);
    let v29 = undefined;
FuzzerInjectionPoint(20);
    v29 = {};
FuzzerInjectionPoint(21);
    [-865879.4747004735];
FuzzerInjectionPoint(22);
    function f32() {
FuzzerInjectionPoint(23);
        const v34 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
        v34.at();
FuzzerInjectionPoint(25);
        for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(26);
            [v34[v36]];
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(29);
        const v43 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(30);
        v43[0] = v43;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f32();
FuzzerInjectionPoint(33);
    f32();
FuzzerInjectionPoint(34);
    %OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(35);
    f32();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f24();
FuzzerInjectionPoint(38);
f24();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(40);
4.326442132138112 - 4.326442132138112;
FuzzerInjectionPoint(41);
Math.tanh();
FuzzerInjectionPoint(42);
const v54 = [1000000000.0,-3.0];
FuzzerInjectionPoint(43);
const v55 = [1935898983];
FuzzerInjectionPoint(44);
v55[2] = v55;
FuzzerInjectionPoint(45);
v55.unshift(v54, -0.0);