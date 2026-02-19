
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
try { v3.setUTCSeconds(-1073741824n); } catch (e) {}
FuzzerInjectionPoint(3);
class C6 extends Map {

}
FuzzerInjectionPoint(5);
function F7(a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f11(a12, a13) {
FuzzerInjectionPoint(9);
    const v14 = a12.constructor;
FuzzerInjectionPoint(10);
    try { v14(v14, v14); } catch (e) {}
FuzzerInjectionPoint(11);
    const v16 = a12.constructor;
FuzzerInjectionPoint(12);
    let v17;
FuzzerInjectionPoint(13);
    try { v17 = v16(); } catch (e) {}
FuzzerInjectionPoint(14);
    v17?.constructor;
FuzzerInjectionPoint(15);
    const v21 = {

        set e(a20) {
FuzzerInjectionPoint(17);
            super[F7] = a12;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return -1073741824n;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
class C22 {

    constructor(a24, a25) {
FuzzerInjectionPoint(24);
        this.e(a25);
FuzzerInjectionPoint(25);
        f11(this);
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(27);
        f11(this);
FuzzerInjectionPoint(28);
    }

    e = f11;

}
FuzzerInjectionPoint(31);
new C22(9223372036854775807, C6);