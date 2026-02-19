
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
class C2 {

}
FuzzerInjectionPoint(8);
function f3(a4) {
FuzzerInjectionPoint(9);
    return C2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3.results = C1;
FuzzerInjectionPoint(12);
f3.parameters = C2;
FuzzerInjectionPoint(13);
const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(20);
const v9 = v6.exports.w0.constructor;
FuzzerInjectionPoint(21);
try { new v9(f3, v6); } catch (e) {}