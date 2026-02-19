
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends F2 {

    constructor(a8, a9) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        const v14 = new SharedArrayBuffer(16, { maxByteLength: 536870889 });
FuzzerInjectionPoint(8);
        const v16 = new Int16Array(v14);
FuzzerInjectionPoint(9);
        new Float64Array(v16);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C6(Uint32Array);