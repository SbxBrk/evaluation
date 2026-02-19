
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return false;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F6(a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v10 = this?.constructor;
FuzzerInjectionPoint(7);
    try { new v10(this); } catch (e) {}
FuzzerInjectionPoint(8);
    a8 * a8;
FuzzerInjectionPoint(9);
    a9 && a9;

    this.a = WeakSet;
FuzzerInjectionPoint(11);
    this.c = -2.220446049250313e-16;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F6();
FuzzerInjectionPoint(14);
new F6(-7.6997891948619195);
FuzzerInjectionPoint(15);
function f16() {
FuzzerInjectionPoint(16);
    const v21 = {

        [55000](a19) {
FuzzerInjectionPoint(18);
            const v20 = %WasmStruct();
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v21[55000] = v21;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f16();
FuzzerInjectionPoint(24);
function f25() {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
([]).keys();
FuzzerInjectionPoint(27);
class C28 extends f25 {

}
FuzzerInjectionPoint(29);
C28.length = C28;

256 - 256;

const v36 = new Uint32Array();

function f39() {
FuzzerInjectionPoint(33);
    return v36;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(36);
    const v45 = {};
FuzzerInjectionPoint(37);
    return a44;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f40(256, 256, 2455, v36);
FuzzerInjectionPoint(40);
BigInt64Array[182] = BigInt64Array;
FuzzerInjectionPoint(41);
f40(3127, 256, f40);
FuzzerInjectionPoint(42);
const v48 = f39();

%OptimizeMaglevOnNextCall(f39);
FuzzerInjectionPoint(44);
new Uint32Array(v48, 2455);