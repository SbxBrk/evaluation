
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends Uint8Array {

}
FuzzerInjectionPoint(6);
C6.of(Float32Array, C6, C6, f1);
FuzzerInjectionPoint(7);
new Float32Array();
FuzzerInjectionPoint(8);
new Int32Array();
FuzzerInjectionPoint(9);
function f12() {
FuzzerInjectionPoint(10);
    return Int32Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f12.arguments = f12;
FuzzerInjectionPoint(13);
function f13() {
FuzzerInjectionPoint(14);
    return 282;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
/[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mudsgi;
FuzzerInjectionPoint(17);
const v15 = /abca|bc/mdsi;
FuzzerInjectionPoint(18);
v15.b = v15;
FuzzerInjectionPoint(19);
const v16 = /abc+?/mdgiy;
FuzzerInjectionPoint(20);
try { v16(v16, f1, 282, v16, Float32Array); } catch (e) {}
FuzzerInjectionPoint(21);
const v19 = `
FuzzerInjectionPoint(22);
    const v20 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(23);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(24);
        v20.__proto__ = v21;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
`;
FuzzerInjectionPoint(27);
function F23(a25, a26, a27) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    const t28 = -9;
FuzzerInjectionPoint(30);
    delete t28[eval];
FuzzerInjectionPoint(31);
}