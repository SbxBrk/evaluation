
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Map {

}
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9, a10) {
FuzzerInjectionPoint(7);
    try { a9(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v12 = a9.constructor;
FuzzerInjectionPoint(9);
    try { new v12(); } catch (e) {}
FuzzerInjectionPoint(10);
    const v16 = {

        set e(a15) {
FuzzerInjectionPoint(12);
            super[F4] = a9;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return -1073741824n;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(19);
        a20.length;
FuzzerInjectionPoint(20);
        const v22 = this.e(a20);
FuzzerInjectionPoint(21);
        v22 % v22;
FuzzerInjectionPoint(22);
        f8(this);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(24);
        f8(this);
FuzzerInjectionPoint(25);
    }

    e = f8;

}
FuzzerInjectionPoint(28);
new C17(9223372036854775807, C3);