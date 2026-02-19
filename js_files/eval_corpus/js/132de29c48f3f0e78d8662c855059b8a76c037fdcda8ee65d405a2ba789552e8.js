
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v2 = /(?!\1(a\1)\1)\1Zu/mvsi;
FuzzerInjectionPoint(7);
const v3 = /\xed\xb0\x80/mvgiy;
FuzzerInjectionPoint(8);
const v4 = /a\nb\bc/mdvsi;
FuzzerInjectionPoint(9);
try { v4.exec(v2); } catch (e) {}
FuzzerInjectionPoint(10);
class C6 {

    n(a8, a9) {
FuzzerInjectionPoint(12);
        try {
FuzzerInjectionPoint(13);
            super.o(v3, this, this);
FuzzerInjectionPoint(14);
        } catch(e11) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return this;
FuzzerInjectionPoint(17);
    }

    c;

    #g;

    2558754519 = f1;

    [f0] = f0;

}
FuzzerInjectionPoint(23);
const v12 = new C6();
FuzzerInjectionPoint(24);
new C6();
FuzzerInjectionPoint(25);
const v14 = new C6();
FuzzerInjectionPoint(26);
class C15 {

    [v14] = C6;

    static {
FuzzerInjectionPoint(29);
        let v16 = this;
FuzzerInjectionPoint(30);
        ({"a":f0,"b":C6,"c":v16,} = v12);
FuzzerInjectionPoint(31);
        super.c = v4;
FuzzerInjectionPoint(32);
        v4.ignoreCase;
FuzzerInjectionPoint(33);
        v2[v2[v4]] = f1;
FuzzerInjectionPoint(34);
    }

    #b = f1;

    1301;

    static #f;

}
FuzzerInjectionPoint(39);
try { new C15(); } catch (e) {}
FuzzerInjectionPoint(40);
const v20 = new C15();
FuzzerInjectionPoint(41);
try { v20.propertyIsEnumerable(v14); } catch (e) {}
FuzzerInjectionPoint(42);
const v22 = new C15();
FuzzerInjectionPoint(43);
const v23 = new C15();
FuzzerInjectionPoint(44);
v23[1301] = v23;
FuzzerInjectionPoint(45);
const v24 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(46);
const v25 = [52039,554392456];
FuzzerInjectionPoint(47);
function F26(a28, a29) {
FuzzerInjectionPoint(48);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
    try { a28.slice(a29, this); } catch (e) {}
FuzzerInjectionPoint(50);
    a29.arguments[1];
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v33 = new F26(v24, F26);
FuzzerInjectionPoint(53);
const v34 = v33?.constructor;
FuzzerInjectionPoint(54);
try { new v34(v24, v24); } catch (e) {}
FuzzerInjectionPoint(55);
const v37 = new Int8Array(v25);
FuzzerInjectionPoint(56);
const v40 = new BigInt64Array();
FuzzerInjectionPoint(57);
try { v40.find(v22); } catch (e) {}
FuzzerInjectionPoint(58);
let v42;
FuzzerInjectionPoint(59);
try { v42 = v40.fill(v33); } catch (e) {}
FuzzerInjectionPoint(60);
v42 ?? v42;
FuzzerInjectionPoint(61);
try { Uint8Array.apply(v14, v25); } catch (e) {}
FuzzerInjectionPoint(62);
function f46() {
FuzzerInjectionPoint(63);
    return v37;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
try { f46(); } catch (e) {}
FuzzerInjectionPoint(66);
let v48 = 10;
FuzzerInjectionPoint(67);
for (; v48--;) {
FuzzerInjectionPoint(68);
    new C15();
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
function f51(a52, a53, a54) {
FuzzerInjectionPoint(71);
    return a52;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
try { f51(v33, v33, v14); } catch (e) {}
FuzzerInjectionPoint(74);
const v57 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x35, 0x31, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x34, 0x36, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v51: f51,

    import_1_v46: f46,

} });