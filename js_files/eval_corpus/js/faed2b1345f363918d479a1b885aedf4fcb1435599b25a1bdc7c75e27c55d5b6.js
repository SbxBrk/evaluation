
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static [1000.0];

    #valueOf(a5) {
FuzzerInjectionPoint(4);
        return 9007199254740992;
FuzzerInjectionPoint(5);
    }

    constructor(a10, a11) {
FuzzerInjectionPoint(7);
        a10 & a10;
FuzzerInjectionPoint(8);
        this.f = a11;
FuzzerInjectionPoint(9);
        try { new a10(a10, -388987.5478325635, this, a11); } catch (e) {}
FuzzerInjectionPoint(10);
        let v14;
FuzzerInjectionPoint(11);
        try { v14 = new a11(); } catch (e) {}
FuzzerInjectionPoint(12);
        let v15;
FuzzerInjectionPoint(13);
        try { v15 = v14.find(a11, a10, v14, this); } catch (e) {}
FuzzerInjectionPoint(14);
        v15 ?? v15;
FuzzerInjectionPoint(15);
        let v17 = v15 && -388987.5478325635;
FuzzerInjectionPoint(16);
        ({"f":v17,} = a10);
FuzzerInjectionPoint(17);
        super[v14] = a10;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
C3[1000] = C3;
FuzzerInjectionPoint(21);
const v18 = new C3(-388987.5478325635, -9007199254740990);
FuzzerInjectionPoint(22);
const v19 = new C3(v18, 1000.0);
FuzzerInjectionPoint(23);
const v20 = new C3(v19, 1000.0);
FuzzerInjectionPoint(24);
v20.h = v20;
FuzzerInjectionPoint(25);
/(?=)/mvy;
FuzzerInjectionPoint(26);
/oWa\D(\c~)/dsgi;
FuzzerInjectionPoint(27);
/La{0,1}?/dvs;
FuzzerInjectionPoint(28);
13n ^ 13n;
FuzzerInjectionPoint(29);
~-1464590951n;
FuzzerInjectionPoint(30);
try { new BigInt64Array(BigInt64Array, BigInt64Array, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(31);
new BigInt64Array(0);
FuzzerInjectionPoint(32);
try { new BigInt64Array(-9007199254740990, v18, C3); } catch (e) {}
FuzzerInjectionPoint(33);
const v36 = new BigInt64Array(255);
FuzzerInjectionPoint(34);
try { v36.join(v19); } catch (e) {}
FuzzerInjectionPoint(35);
new BigInt64Array(3294);
FuzzerInjectionPoint(36);
const v41 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(37);
const v42 = [52039,554392456];
FuzzerInjectionPoint(38);
function F43(a45, a46) {
FuzzerInjectionPoint(39);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
    const v47 = this?.__lookupSetter__;
FuzzerInjectionPoint(41);
    try { new v47(this); } catch (e) {}
FuzzerInjectionPoint(42);
    a45[1];
FuzzerInjectionPoint(43);
    a46.arguments[1];
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v52 = new F43(v41, F43);
FuzzerInjectionPoint(46);
v52.length;
FuzzerInjectionPoint(47);
const v55 = new Int8Array(v42);
FuzzerInjectionPoint(48);
0 - 0;
FuzzerInjectionPoint(49);
const v59 = new BigInt64Array();
FuzzerInjectionPoint(50);
try { v59.toString(); } catch (e) {}
FuzzerInjectionPoint(51);
let v61;
FuzzerInjectionPoint(52);
try { v61 = v59.fill(v52); } catch (e) {}
FuzzerInjectionPoint(53);
v61 ?? v61;
FuzzerInjectionPoint(54);
function f64() {
FuzzerInjectionPoint(55);
    return v55;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function f65(a66, a67, a68) {
FuzzerInjectionPoint(58);
    return a66;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v70 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x36, 0x35, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x36, 0x34, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v65: f65,

    import_1_v64: f64,

} });