
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1024);
FuzzerInjectionPoint(2);
let v3;
FuzzerInjectionPoint(3);
try { v3 = v2(BigInt64Array, v2, 1024, v2); } catch (e) {}
FuzzerInjectionPoint(4);
v3 ?? v3;
FuzzerInjectionPoint(5);
try { v3.p(1024, BigInt); } catch (e) {}
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
    BigInt(1024);
FuzzerInjectionPoint(8);
} catch(e8) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
10 - 10;
FuzzerInjectionPoint(11);
new Uint32Array(10);
FuzzerInjectionPoint(12);
4 + 4;
FuzzerInjectionPoint(13);
new BigInt64Array(4);
FuzzerInjectionPoint(14);
new Uint8Array(127);
FuzzerInjectionPoint(15);
new Uint8ClampedArray(3851);
FuzzerInjectionPoint(16);
Int8Array.prototype = Int8Array;
FuzzerInjectionPoint(17);
const v25 = new Int8Array(2949);
FuzzerInjectionPoint(18);
try { v25.find(v25); } catch (e) {}
FuzzerInjectionPoint(19);
function F27() {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    const v29 = this?.constructor;
FuzzerInjectionPoint(22);
    try { new v29(); } catch (e) {}
FuzzerInjectionPoint(23);
    -1925779716;
FuzzerInjectionPoint(24);
    this.a = 1925779716;
FuzzerInjectionPoint(25);
    this.e = 1925779716;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
F27.arguments = F27;
FuzzerInjectionPoint(28);
const v33 = new F27();
FuzzerInjectionPoint(29);
v33.f = v33;
FuzzerInjectionPoint(30);
new F27();
FuzzerInjectionPoint(31);
const v35 = new BigInt64Array();
FuzzerInjectionPoint(32);
v35.length;
FuzzerInjectionPoint(33);
new Array(128);
FuzzerInjectionPoint(34);
class C46 extends Array {

    get g() {
FuzzerInjectionPoint(36);
        const t35 = `Tjn${-2053101372}setMonth${this}4294967295`;
FuzzerInjectionPoint(37);
        delete t35[this];
FuzzerInjectionPoint(38);
        -13 >> -11;
FuzzerInjectionPoint(39);
        Math.atanh(this);
FuzzerInjectionPoint(40);
    }

}
FuzzerInjectionPoint(42);
C46.d = C46;
FuzzerInjectionPoint(43);
const v56 = new C46();
FuzzerInjectionPoint(44);
try { v56.concat(v33); } catch (e) {}
FuzzerInjectionPoint(45);
function f59(a60) {
FuzzerInjectionPoint(46);
    return a60;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f59.e = f59;
FuzzerInjectionPoint(49);
const v66 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

    0x03, 0x60, 0x01, 0x6F, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x6F,

    0x60, 0x03, 0x7F, 0x7C, 0x7D, 0x00, 0x02, 0x2F, 0x02, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x35, 0x39,

    0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F,

    0x76, 0x35, 0x38, 0x00, 0x01, 0x03, 0x02, 0x01, 0x02, 0x04,

    0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

    0x00, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x02, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

])),

{ imports: {

    import_0_v59: f59,

    import_1_v58: Date,

} });
FuzzerInjectionPoint(68);
const v67 = v66?.constructor;
FuzzerInjectionPoint(69);
try { new v67(v25); } catch (e) {}