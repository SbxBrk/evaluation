
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5572,6,268435440,0,-268435456,-1024,-4096,2,-267764534,-10];
FuzzerInjectionPoint(2);
new Int8Array(2738);
FuzzerInjectionPoint(3);
new Float32Array();
FuzzerInjectionPoint(4);
function F7(a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11(a12) {
FuzzerInjectionPoint(8);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(9);
        Math.ceil();
FuzzerInjectionPoint(10);
        v13 << "HJm";
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f18(a19, a20) {
FuzzerInjectionPoint(14);
    a19.constructor = f11;
FuzzerInjectionPoint(15);
    const v21 = a19.constructor;
FuzzerInjectionPoint(16);
    try { v21(); } catch (e) {}
FuzzerInjectionPoint(17);
    new v21();
FuzzerInjectionPoint(18);
    const v26 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(19);
    v26.byteLength;
FuzzerInjectionPoint(20);
    const v29 = new DataView(v26);
FuzzerInjectionPoint(21);
    v29.getInt32(a19);
FuzzerInjectionPoint(22);
    v29.getUint8(a20);
FuzzerInjectionPoint(23);
    return f18;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C32 {

    constructor(a34, a35) {
FuzzerInjectionPoint(27);
        this.e(a34);
FuzzerInjectionPoint(28);
        const v37 = this.e;
FuzzerInjectionPoint(29);
        v37(0.6604536347082792).toString();
FuzzerInjectionPoint(30);
        this.e(a35);
FuzzerInjectionPoint(31);
        try { f18(v37); } catch (e) {}
FuzzerInjectionPoint(32);
        %OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(33);
        f18(this);
FuzzerInjectionPoint(34);
    }

    e = f18;

}
FuzzerInjectionPoint(37);
new C32(v0, v0);