
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    5.0 + 5.0;
FuzzerInjectionPoint(3);
    const v14 = {

        h: 5.0,

        get g() {
FuzzerInjectionPoint(6);
            129 >= 5.0;
FuzzerInjectionPoint(7);
            return 129;
FuzzerInjectionPoint(8);
        },

        h: 5.0,

        unscopables: 129,

        d: 5.0,

        __proto__: "size",

        set f(a8) {
FuzzerInjectionPoint(14);
            this[a8] = 5.0;
FuzzerInjectionPoint(15);
            const v9 = a8 ?? 129;
FuzzerInjectionPoint(16);
            const t2 = {};
FuzzerInjectionPoint(17);
            t2.c = this;
FuzzerInjectionPoint(18);
            const v11 = {};
FuzzerInjectionPoint(19);
            v11.c = this;
FuzzerInjectionPoint(20);
            v11.d = v9;
FuzzerInjectionPoint(21);
            const v12 = {};
FuzzerInjectionPoint(22);
            v12.c = this;
FuzzerInjectionPoint(23);
            v12.d = v9;
FuzzerInjectionPoint(24);
            v12.g = this;
FuzzerInjectionPoint(25);
            const v13 = {};
FuzzerInjectionPoint(26);
            v13.c = this;
FuzzerInjectionPoint(27);
            v13.d = v9;
FuzzerInjectionPoint(28);
            v13.g = "size";
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return v14;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
const v17 = f0();
FuzzerInjectionPoint(36);
v17.g = v17;
FuzzerInjectionPoint(37);
try { Float64Array.bind(63239n); } catch (e) {}
FuzzerInjectionPoint(38);
new Float64Array(4096);
FuzzerInjectionPoint(39);
const v30 = new Uint8ClampedArray(244);
FuzzerInjectionPoint(40);
Float64Array.prototype = Float64Array;
FuzzerInjectionPoint(41);
new Float64Array(638);
FuzzerInjectionPoint(42);
function F34() {
FuzzerInjectionPoint(43);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
    const v36 = this?.constructor;
FuzzerInjectionPoint(45);
    try { new v36(); } catch (e) {}
FuzzerInjectionPoint(46);
    this.a = 1925779716;
FuzzerInjectionPoint(47);
    this.e = v30;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v39 = new F34();
FuzzerInjectionPoint(50);
const v40 = new F34();
FuzzerInjectionPoint(51);
const v41 = v40?.constructor;
FuzzerInjectionPoint(52);
try { new v41(); } catch (e) {}
FuzzerInjectionPoint(53);
new F34();
FuzzerInjectionPoint(54);
new Array(128);
FuzzerInjectionPoint(55);
268435456n << 268435456n;
FuzzerInjectionPoint(56);
13n === 13n;
FuzzerInjectionPoint(57);
class C55 extends Array {

    get g() {
FuzzerInjectionPoint(59);
        `Tjn${-2053101372}setMonth${this}4294967295${this}RIQLl${-2053101372}jh${this}PI`;
FuzzerInjectionPoint(60);
        delete Array[this];
FuzzerInjectionPoint(61);
        -13 >> -11;
FuzzerInjectionPoint(62);
        v39.atanh(-1.6748142045965508);
FuzzerInjectionPoint(63);
    }

}
FuzzerInjectionPoint(65);
const v65 = new C55();
FuzzerInjectionPoint(66);
try { v65.concat(v39); } catch (e) {}
FuzzerInjectionPoint(67);
function f68(a69) {
FuzzerInjectionPoint(68);
    return a69;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f68.e = f68;
FuzzerInjectionPoint(71);
const v75 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

    0x03, 0x60, 0x01, 0x6F, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x6F,

    0x60, 0x03, 0x7F, 0x7C, 0x7D, 0x00, 0x02, 0x2F, 0x02, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x36, 0x38,

    0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F,

    0x76, 0x36, 0x37, 0x00, 0x01, 0x03, 0x02, 0x01, 0x02, 0x04,

    0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

    0x00, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x02, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

])),

{ imports: {

    import_0_v68: f68,

    import_1_v67: Date,

} });