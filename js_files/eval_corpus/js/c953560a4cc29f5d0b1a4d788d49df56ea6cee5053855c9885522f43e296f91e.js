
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
        function f12() {
FuzzerInjectionPoint(10);
            function f15(a16) {
FuzzerInjectionPoint(11);
                const v17 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(12);
                const v18 = [536870912,4];
FuzzerInjectionPoint(13);
                Math.log2(v18 >> 45324);
FuzzerInjectionPoint(14);
                v17.b = v17;
FuzzerInjectionPoint(15);
                return v18;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f15(-4294967295);
FuzzerInjectionPoint(18);
            return f12;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f12();
FuzzerInjectionPoint(21);
        f12();
FuzzerInjectionPoint(22);
        %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(23);
        f12();
FuzzerInjectionPoint(24);
        return v11;
FuzzerInjectionPoint(25);
    }

    #e;

}
FuzzerInjectionPoint(28);
try { C3.call(C3); } catch (e) {}
FuzzerInjectionPoint(29);
const v28 = new C3();
FuzzerInjectionPoint(30);
const v29 = new C3();
FuzzerInjectionPoint(31);
const v30 = new C3();
FuzzerInjectionPoint(32);
function F31(a33, a34, a35, a36) {
FuzzerInjectionPoint(33);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
    a33++;
FuzzerInjectionPoint(35);
    function f38() {
FuzzerInjectionPoint(36);
        for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(37);
            -v39;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        return f38;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    f38();
FuzzerInjectionPoint(42);
    %OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(43);
    this.a = a33;
FuzzerInjectionPoint(44);
    this.d = v29;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
v30.c = ([-58284,14,-1073741824,7947,-1,255]).toSpliced();
FuzzerInjectionPoint(47);
function f48(a49, a50, a51) {
FuzzerInjectionPoint(48);
    const v55 = {

        ...f48,

        get f() {
FuzzerInjectionPoint(51);
            return 129;
FuzzerInjectionPoint(52);
        },

        b: a49,

        h: a50,

        set c(a54) {
FuzzerInjectionPoint(56);
        },

        e: 10,

        a: Int8Array,

        ...a49,

    };
FuzzerInjectionPoint(61);
    return v55;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f48();
FuzzerInjectionPoint(64);
f48(f48(BigInt64Array, 129));
FuzzerInjectionPoint(65);
const v59 = new F31(-444557866, v29, -12, 16);
FuzzerInjectionPoint(66);
v59.d;
FuzzerInjectionPoint(67);
const v61 = new F31(16, v30, 16, -12);
FuzzerInjectionPoint(68);
v61.d;
FuzzerInjectionPoint(69);
new F31(-444557866, v28, -444557866, -12);
FuzzerInjectionPoint(70);
const v65 = {

    get f() {
FuzzerInjectionPoint(72);
    },

};
FuzzerInjectionPoint(74);
function* f68(a69, a70, a71, a72) {
FuzzerInjectionPoint(75);
    new WeakMap();
FuzzerInjectionPoint(76);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(77);
    return -1000.0;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
function F76(a78, a79) {
FuzzerInjectionPoint(80);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(81);
    a79.a;
FuzzerInjectionPoint(82);
    this.f = a79;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
F76.length = F76;
FuzzerInjectionPoint(85);
new F76(C3, v59);
FuzzerInjectionPoint(86);
const v82 = new F76(v29, v61);
FuzzerInjectionPoint(87);
v82.f = v82;
FuzzerInjectionPoint(88);
new F76(16, v61);
FuzzerInjectionPoint(89);
const v84 = [8,-9007199254740991,-65535,-1073741824,-9007199254740991,-39118,1523983063,9007199254740990];
FuzzerInjectionPoint(90);
v84[0] = v84;
FuzzerInjectionPoint(91);
function f85() {
FuzzerInjectionPoint(92);
    return f85;
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
const v88 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05,

    0x01, 0x60, 0x00, 0x01, 0x70, 0x02, 0x18, 0x01, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x38, 0x35, 0x00,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x07, 0x02, 0x70, 0x00, 0x0A,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x0D, 0x02, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x03, 0x77,

    0x74, 0x31, 0x01, 0x01, 0x09, 0x19, 0x02, 0x02, 0x00, 0x41,

    0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02,

    0x01, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00,

    0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v85: f85,

} });
FuzzerInjectionPoint(110);
const v89 = %WasmStruct();
FuzzerInjectionPoint(111);
[26919,0];
FuzzerInjectionPoint(112);
const v92 = gc();
FuzzerInjectionPoint(113);
v92 ?? v92;