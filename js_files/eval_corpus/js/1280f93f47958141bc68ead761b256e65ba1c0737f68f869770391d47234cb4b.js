
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    b = -444557866;

    get g() {
FuzzerInjectionPoint(4);
        return -12;
FuzzerInjectionPoint(5);
    }

    static #toString(a9, a10) {
FuzzerInjectionPoint(7);
        const v11 = a10 ** 16;
FuzzerInjectionPoint(8);
        this[9] = this;
FuzzerInjectionPoint(9);
        return v11;
FuzzerInjectionPoint(10);
    }

    #e;

}
FuzzerInjectionPoint(13);
try { C3.call(C3); } catch (e) {}
FuzzerInjectionPoint(14);
const v13 = new C3();
FuzzerInjectionPoint(15);
const v14 = new C3();
FuzzerInjectionPoint(16);
const v15 = new C3();
FuzzerInjectionPoint(17);
function F16(a18, a19, a20, a21) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    a18++;
FuzzerInjectionPoint(20);
    function f23() {
FuzzerInjectionPoint(21);
        for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(22);
            -v24;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        return f23;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f23();
FuzzerInjectionPoint(27);
    %OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(28);
    this.a = a18;
FuzzerInjectionPoint(29);
    this.d = v14;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v15.c = ([-58284,14,-1073741824,7947,-1,255]).toSpliced();
FuzzerInjectionPoint(32);
function f33(a34, a35, a36) {
FuzzerInjectionPoint(33);
    const v40 = {

        ...f33,

        get f() {
FuzzerInjectionPoint(36);
            return 129;
FuzzerInjectionPoint(37);
        },

        b: a34,

        h: a35,

        set c(a39) {
FuzzerInjectionPoint(41);
        },

        e: 10,

        a: Int8Array,

        ...a34,

    };
FuzzerInjectionPoint(46);
    return v40;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f33();
FuzzerInjectionPoint(49);
f33(f33(BigInt64Array, 129));
FuzzerInjectionPoint(50);
const v44 = new F16(-444557866, v14, -12, 16);
FuzzerInjectionPoint(51);
v44.d;
FuzzerInjectionPoint(52);
const v46 = new F16(16, v15, 16, -12);
FuzzerInjectionPoint(53);
v46.d;
FuzzerInjectionPoint(54);
new F16(-444557866, v13, -444557866, -12);
FuzzerInjectionPoint(55);
const v50 = {

    get f() {
FuzzerInjectionPoint(57);
    },

};
FuzzerInjectionPoint(59);
function* f53(a54, a55, a56, a57) {
FuzzerInjectionPoint(60);
    new WeakMap();
FuzzerInjectionPoint(61);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(62);
    return -1000.0;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
function F61(a63, a64) {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
    a64.a;
FuzzerInjectionPoint(67);
    this.f = a64;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
F61.length = F61;
FuzzerInjectionPoint(70);
new F61(C3, v44);
FuzzerInjectionPoint(71);
const v67 = new F61(v14, v46);
FuzzerInjectionPoint(72);
v67.f = v67;
FuzzerInjectionPoint(73);
new F61(16, v46);
FuzzerInjectionPoint(74);
const v69 = [8,-9007199254740991,-65535,-1073741824,-9007199254740991,-39118,1523983063,9007199254740990];
FuzzerInjectionPoint(75);
v69[0] = v69;
FuzzerInjectionPoint(76);
function f70() {
FuzzerInjectionPoint(77);
    return f70;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v73 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x70, 0x02, 0x18, 0x01, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x37, 0x30, 0x00,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x07, 0x02, 0x70, 0x00, 0x0A,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x0D, 0x02, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x03, 0x77,

    0x74, 0x31, 0x01, 0x01, 0x09, 0x19, 0x02, 0x02, 0x00, 0x41,

    0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02,

    0x01, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00,

    0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v70: f70,

} });
FuzzerInjectionPoint(95);
const v74 = %WasmStruct();
FuzzerInjectionPoint(96);
[26919,0];
FuzzerInjectionPoint(97);
const v77 = gc();
FuzzerInjectionPoint(98);
v77 ?? v77;