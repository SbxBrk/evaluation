
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
0.060497403807598715 + 0.060497403807598715;
FuzzerInjectionPoint(2);
new BigInt64Array(129);
FuzzerInjectionPoint(3);
new Int8Array(0);
FuzzerInjectionPoint(4);
new BigUint64Array(8);
FuzzerInjectionPoint(5);
new Int16Array(2939);
FuzzerInjectionPoint(6);
new Float32Array(129);
FuzzerInjectionPoint(7);
new Float64Array(2923);
FuzzerInjectionPoint(8);
([-865879.4747004735]).fill(4294967296);
FuzzerInjectionPoint(9);
function f23() {
FuzzerInjectionPoint(10);
    return f23;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C24 {

}
FuzzerInjectionPoint(14);
class C25 {

}
FuzzerInjectionPoint(16);
function f26(a27, a28, a29) {
FuzzerInjectionPoint(17);
    return { 257: C25, 6: Map, 1073741824: Int16Array, ...a27 };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f26(f26(C24, C25, C25));
FuzzerInjectionPoint(20);
f23.caller;
FuzzerInjectionPoint(21);
function f35() {
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v38 = {};
FuzzerInjectionPoint(24);
v38.flavor = "d";
FuzzerInjectionPoint(25);
gc(v38);
FuzzerInjectionPoint(26);
class C42 extends WeakMap {

}
FuzzerInjectionPoint(28);
new C42();
FuzzerInjectionPoint(29);
const v46 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(30);
function f48() {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
function f49(a50, a51, a52) {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v54 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x05, 0x01, 0xD0, 0xC0, 0x0F, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(40);
function f55() {
FuzzerInjectionPoint(41);
    const v59 = {

        ["1000"]: "1000",

        set e(a58) {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    return v59;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v60 = f55();
FuzzerInjectionPoint(49);
function F61(a63, a64) {
FuzzerInjectionPoint(50);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
    a63.e = a63;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
new F61(f55);
FuzzerInjectionPoint(54);
new F61(v60);