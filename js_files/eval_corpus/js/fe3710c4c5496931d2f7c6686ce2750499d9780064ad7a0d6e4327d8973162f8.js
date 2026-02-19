
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
gc(F0);
FuzzerInjectionPoint(5);
const v4 = /[\p{Script_Extensions=Mongolian}&&\p{Number}]z/mvgiy;
FuzzerInjectionPoint(6);
const v5 = %WasmArray();
FuzzerInjectionPoint(7);
try { v5(); } catch (e) {}
FuzzerInjectionPoint(8);
const v9 = {};
FuzzerInjectionPoint(9);
for (let v10 = 0; v10 < 10; v10++) {
FuzzerInjectionPoint(10);
    v4[v10] = v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
(10).toLocaleString();
FuzzerInjectionPoint(13);
const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(19);
(256).toLocaleString("number");