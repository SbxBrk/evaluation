
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = new Int16Array(53416);
FuzzerInjectionPoint(2);
v10.lastIndexOf(53416);
FuzzerInjectionPoint(3);
function f12(a13) {
FuzzerInjectionPoint(4);
    const t3 = "function";
FuzzerInjectionPoint(5);
    t3[268435439] = typeof WeakMap === "function";
FuzzerInjectionPoint(6);
    return a13;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
(-670853810n).toString();
FuzzerInjectionPoint(9);
const v20 = /abc?/musg;
FuzzerInjectionPoint(10);
function f21(a22, a23) {
FuzzerInjectionPoint(11);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        this.f = a26;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v29 = new F24(v20);
FuzzerInjectionPoint(16);
    v29.c = v29;
FuzzerInjectionPoint(17);
    const v30 = v29.f;
FuzzerInjectionPoint(18);
    v30.b = v30;
FuzzerInjectionPoint(19);
    return f21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f21(Uint16Array, Uint16Array);
FuzzerInjectionPoint(22);
f21();
FuzzerInjectionPoint(23);
new Uint8Array(7);
FuzzerInjectionPoint(24);
new Uint16Array(1641);
FuzzerInjectionPoint(25);
new Float32Array(20);
FuzzerInjectionPoint(26);
const v46 = new WeakSet();
FuzzerInjectionPoint(27);
const v47 = {

    f: WeakSet,

    [Float64Array]: Float64Array,

    d: WeakSet,

    [v46]: BigInt64Array,

    c: v46,

    h: Float64Array,

    [BigInt64Array]: v46,

    g: Float64Array,

    ...BigInt64Array,

};
FuzzerInjectionPoint(38);
const v48 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(39);
v48[2] = v48;
FuzzerInjectionPoint(40);
v48.fill(-2044956526);
FuzzerInjectionPoint(41);
function f51() {
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f52() {
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
try { f51.forEach(f52); } catch (e) {}
FuzzerInjectionPoint(46);
256 & 256;
FuzzerInjectionPoint(47);
new Float64Array();
FuzzerInjectionPoint(48);
class C59 {

}
FuzzerInjectionPoint(50);
with (/\11/msgiy) {
FuzzerInjectionPoint(51);
    C59 = C59;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v65 = new Uint32Array(3127);
FuzzerInjectionPoint(54);
function f66() {
FuzzerInjectionPoint(55);
    return v65;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function f67(a68, a69, a70, a71) {
FuzzerInjectionPoint(58);
    a71.constructor;
FuzzerInjectionPoint(59);
    return a71;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v107 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x17,

    0x04, 0x60, 0x00, 0x00, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7C,

    0x7D, 0x7D, 0x00, 0x60, 0x02, 0x7F, 0x7D, 0x00, 0x60, 0x02,

    0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x03, 0x04, 0x01, 0x00,

    0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x01, 0x00, 0x02,

    0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x87, 0x01, 0x01, 0x84, 0x01,

    0x15, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7D, 0x01,

    0x7D, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7D, 0x01,

    0x7C, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7D, 0x01,

    0x7F, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7E, 0x01,

    0x7E, 0x01, 0x7D, 0x41, 0xAF, 0xF4, 0x7D, 0x21, 0x02, 0x41,

    0xF8, 0xFE, 0xCC, 0xF3, 0x79, 0x21, 0x03, 0x41, 0x09, 0x21,

    0x04, 0x43, 0x00, 0x00, 0x80, 0x7F, 0x21, 0x05, 0x43, 0xA5,

    0xD4, 0x68, 0x53, 0x21, 0x06, 0x43, 0x00, 0x00, 0x80, 0x40,

    0x21, 0x07, 0x44, 0xD0, 0x3A, 0x72, 0xC1, 0xB5, 0x8A, 0xBD,

    0x3F, 0x21, 0x08, 0x06, 0x00, 0x07, 0x00, 0x21, 0x09, 0x21,

    0x0A, 0x21, 0x0B, 0x21, 0x0C, 0x21, 0x0D, 0x21, 0x0E, 0x07,

    0x01, 0x21, 0x0F, 0x21, 0x10, 0x07, 0x00, 0x21, 0x11, 0x21,

    0x12, 0x21, 0x13, 0x21, 0x14, 0x21, 0x15, 0x21, 0x16, 0x19,

    0x0B, 0x0B,

])));
FuzzerInjectionPoint(84);
let v108;
FuzzerInjectionPoint(85);
try { v108 = f67(f52, Float64Array, BigUint64Array, f52); } catch (e) {}
FuzzerInjectionPoint(86);
v108.e = v108;
FuzzerInjectionPoint(87);
let v109 = f67(256, 256, BigInt64Array, v65);
FuzzerInjectionPoint(88);
const v110 = f66();
FuzzerInjectionPoint(89);
const v112 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x01, 0x60, 0x08, 0x7E, 0x7E, 0x7F, 0x7E, 0x7C, 0x7E, 0x7E,

    0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01,

    0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(96);
function f114(a115, a116) {
FuzzerInjectionPoint(97);
    const v117 = { __proto__: a115, ...a115, [1000000000000.0]: f114, [a116]: a116 };
FuzzerInjectionPoint(98);
    return 1000000000000.0;
FuzzerInjectionPoint(99);
}
FuzzerInjectionPoint(100);
[v109,f66,...BigInt64Array] = v110;