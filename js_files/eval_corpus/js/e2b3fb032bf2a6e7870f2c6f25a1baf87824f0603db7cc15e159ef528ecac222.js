
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.length = 1073741825n;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f2, "parameters", { configurable: true, value: v1 });
FuzzerInjectionPoint(7);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(14);
const v8 = v5.exports.w0.constructor;
FuzzerInjectionPoint(15);
try { new v8(f2); } catch (e) {}