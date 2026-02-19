
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [f0,f0,f0];
FuzzerInjectionPoint(4);
const v2 = [f0,f0];
FuzzerInjectionPoint(5);
[v2,v2,v2,v2];
FuzzerInjectionPoint(6);
const v7 = [f0];
FuzzerInjectionPoint(7);
[f0,[v7,0.16549409324277375,0.16549409324277375,v7],v1];
FuzzerInjectionPoint(8);
let v13 = 9;
FuzzerInjectionPoint(9);
new Float64Array(v13);
FuzzerInjectionPoint(10);
new BigUint64Array(128);
FuzzerInjectionPoint(11);
let v19 = 459;
FuzzerInjectionPoint(12);
v13 <<= 6232;
FuzzerInjectionPoint(13);
const v24 = new BigUint64Array(v19);
FuzzerInjectionPoint(14);
try { Array.from(v24); } catch (e) {}
FuzzerInjectionPoint(15);
const v28 = new Array(8);
FuzzerInjectionPoint(16);
let v30 = 9007199254740992;
FuzzerInjectionPoint(17);
!556.780688851456;
FuzzerInjectionPoint(18);
Math.abs(v19++);
FuzzerInjectionPoint(19);
++v30;
FuzzerInjectionPoint(20);
try { v28.findIndex(v28); } catch (e) {}
FuzzerInjectionPoint(21);
const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x06, 0xEC, 0xA3, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(27);
class C42 {

}
FuzzerInjectionPoint(29);
C42.name = C42;
FuzzerInjectionPoint(30);
const v43 = C42.__proto__;
FuzzerInjectionPoint(31);
v43.d = v43;
FuzzerInjectionPoint(32);
v43();
FuzzerInjectionPoint(33);
new Map();
FuzzerInjectionPoint(34);
const t38 = "-9223372036854775807";
FuzzerInjectionPoint(35);
t38[v24] = v13;
FuzzerInjectionPoint(36);
try { C42.keyFor(8, v13, Array, v13); } catch (e) {}
FuzzerInjectionPoint(37);
gc({ execution: "async", type: "minor" });