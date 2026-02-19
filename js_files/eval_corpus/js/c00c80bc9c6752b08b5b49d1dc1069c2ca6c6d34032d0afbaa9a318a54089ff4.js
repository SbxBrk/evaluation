
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    4294967296 = v0;

    n() {
FuzzerInjectionPoint(5);
        let v2 = this;
FuzzerInjectionPoint(6);
        [v2] = v0;
FuzzerInjectionPoint(7);
        Symbol.matchAll;
FuzzerInjectionPoint(8);
        Math.atanh();
FuzzerInjectionPoint(9);
        Math.log();
FuzzerInjectionPoint(10);
        ~v0;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v10 = new C1();
FuzzerInjectionPoint(14);
const v11 = new C1();
FuzzerInjectionPoint(15);
const v12 = new C1();
FuzzerInjectionPoint(16);
const v13 = [v12,v12,v12];
FuzzerInjectionPoint(17);
const v14 = [v12];
FuzzerInjectionPoint(18);
let v15;
FuzzerInjectionPoint(19);
try { v15 = v14.concat(v10); } catch (e) {}
FuzzerInjectionPoint(20);
try { v15.concat(v11); } catch (e) {}
FuzzerInjectionPoint(21);
const v17 = [v10,C1,v14];
FuzzerInjectionPoint(22);
function f18() {
FuzzerInjectionPoint(23);
    return v17;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
-2147483647 >>> -2147483647;
FuzzerInjectionPoint(26);
-7;
FuzzerInjectionPoint(27);
let v23 = 5;
FuzzerInjectionPoint(28);
v23--;
FuzzerInjectionPoint(29);
Math.asinh(-2147483647);
FuzzerInjectionPoint(30);
const v31 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x03, 0x01, 0x04, 0x09, 0x06, 0x08, 0x01, 0x7E, 0x01,

    0x42, 0x80, 0x80, 0x7C, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77,

    0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(38);
function F32(a34, a35) {
FuzzerInjectionPoint(39);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
new F32(v13);