
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    for (const v2 in this) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = Array instanceof F0;
FuzzerInjectionPoint(7);
const v6 = Array(255);
FuzzerInjectionPoint(8);
let v7;
FuzzerInjectionPoint(9);
try { v7 = v6.findIndex(Array); } catch (e) {}
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
const t0 = 7;
FuzzerInjectionPoint(13);
t0(0, 34);
FuzzerInjectionPoint(14);
} catch (e) {}
FuzzerInjectionPoint(15);
switch (v5) {

    case v5:
FuzzerInjectionPoint(17);
        v7[268435456] = 255;
FuzzerInjectionPoint(18);
        break;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v15 = [Uint16Array,1000];
FuzzerInjectionPoint(21);
const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(27);
v15.flat(-3.0);