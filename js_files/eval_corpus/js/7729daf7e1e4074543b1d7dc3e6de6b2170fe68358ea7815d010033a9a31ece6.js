
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = (216.76877115151024).constructor;
FuzzerInjectionPoint(4);
Object.defineProperty(v3, "length", { writable: true, configurable: true, value: 3019 });
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(f4, "results", { value: v3 });
FuzzerInjectionPoint(9);
f4.parameters = C2;
FuzzerInjectionPoint(10);
const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(17);
const v10 = v7.exports.w0.constructor;
FuzzerInjectionPoint(18);
try { new v10(f4); } catch (e) {}