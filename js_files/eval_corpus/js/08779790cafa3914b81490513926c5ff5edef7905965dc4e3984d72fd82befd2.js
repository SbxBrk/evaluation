
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[f0,f0,f0];
FuzzerInjectionPoint(4);
[f0,0.16549409324277375,0.16549409324277375,f0];
FuzzerInjectionPoint(5);
[f0,f0];
FuzzerInjectionPoint(6);
let v10 = 9;
FuzzerInjectionPoint(7);
new Float64Array(v10);
FuzzerInjectionPoint(8);
new BigUint64Array(128);
FuzzerInjectionPoint(9);
let v16 = 459;
FuzzerInjectionPoint(10);
v10 <<= 6232;
FuzzerInjectionPoint(11);
let v24 = 9007199254740992;
FuzzerInjectionPoint(12);
Math.abs(v16++);
FuzzerInjectionPoint(13);
++v24;
FuzzerInjectionPoint(14);
const v31 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x06, 0xEC, 0xA3, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(20);
class C32 {

}
FuzzerInjectionPoint(22);
C32.name = C32;
FuzzerInjectionPoint(23);
const v33 = C32.__proto__;
FuzzerInjectionPoint(24);
v33.d = v33;
FuzzerInjectionPoint(25);
v33();
FuzzerInjectionPoint(26);
const t29 = "-9223372036854775807";
FuzzerInjectionPoint(27);
t29[v16] = v10;
FuzzerInjectionPoint(28);
try { C32.keyFor(8, v10, Array, v10); } catch (e) {}
FuzzerInjectionPoint(29);
gc({ execution: "async" });