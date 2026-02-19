
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = -2147483649;
FuzzerInjectionPoint(2);
v3--;
FuzzerInjectionPoint(3);
let v5;
FuzzerInjectionPoint(4);
try { v5 = v3(); } catch (e) {}
FuzzerInjectionPoint(5);
v5 ?? v5;
FuzzerInjectionPoint(6);
new Array(70, Array);
FuzzerInjectionPoint(7);
const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x0E, 0x02, 0x7F, 0x01, 0x41, 0x08,

    0x0B, 0x7D, 0x01, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x0B, 0x07,

    0x13, 0x03, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x03, 0x77,

    0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(16);
-128 & -128;
FuzzerInjectionPoint(17);
[[[v3,3]],-128];
FuzzerInjectionPoint(18);
function f22() {
FuzzerInjectionPoint(19);
    return 536870887;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new WeakMap();
FuzzerInjectionPoint(22);
let v26 = -3.0;
FuzzerInjectionPoint(23);
v26--;
FuzzerInjectionPoint(24);
class C29 {

    165;

    constructor(a31, a32) {
FuzzerInjectionPoint(27);
        this[165];
FuzzerInjectionPoint(28);
        const v35 = Symbol.toStringTag;
FuzzerInjectionPoint(29);
        v35.description;
FuzzerInjectionPoint(30);
        Symbol.for();

        this[v35] = C29;

        this[165];

        a32 >>> a32;
FuzzerInjectionPoint(34);
        if (a31) {
FuzzerInjectionPoint(35);
            ("minor").substring(this, a32);
FuzzerInjectionPoint(36);
            gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(37);
        } else {
FuzzerInjectionPoint(38);
            this.toJSON();
FuzzerInjectionPoint(39);
        }

    }

}
FuzzerInjectionPoint(42);
try { new C29(1024); } catch (e) {}
FuzzerInjectionPoint(43);
function f49(a50, a51) {

    a51 ?? a51;
FuzzerInjectionPoint(45);
    -2.2250738585072014e-308 ?? -2.2250738585072014e-308;
FuzzerInjectionPoint(46);
    [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(47);
    const v55 = [1.2415723397903414e+308];
FuzzerInjectionPoint(48);
    try { new v55(); } catch (e) {}
FuzzerInjectionPoint(49);
    946.0788051493657 + 946.0788051493657;

}
FuzzerInjectionPoint(51);
C29.toString = f49;
FuzzerInjectionPoint(52);
const v61 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(53);
v61.g = v61;
FuzzerInjectionPoint(54);
try { new C29(-186.14458465520704, v26); } catch (e) {}
FuzzerInjectionPoint(55);
class C63 {

    static {
FuzzerInjectionPoint(57);
        const v65 = {};
FuzzerInjectionPoint(58);
    }

    static g;

    [C29] = C29;

}
FuzzerInjectionPoint(62);
new C63();
FuzzerInjectionPoint(63);
const v68 = [-Infinity];
FuzzerInjectionPoint(64);
function F69(a71, a72) {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
~-1.2286122503867246e+308;
FuzzerInjectionPoint(68);
function F76(a78, a79, a80) {
FuzzerInjectionPoint(69);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
Math.clz32(v68);