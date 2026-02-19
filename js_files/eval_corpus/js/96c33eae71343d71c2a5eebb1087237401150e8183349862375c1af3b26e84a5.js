
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
class C6 extends C2 {

    constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        const v14 = new SharedArrayBuffer(268435441, { maxByteLength: 536870887 });
FuzzerInjectionPoint(10);
        const v16 = new Uint16Array(v14);
FuzzerInjectionPoint(11);
        v16.copyWithin(-58130);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C6(F0, C6, -58130, F0);