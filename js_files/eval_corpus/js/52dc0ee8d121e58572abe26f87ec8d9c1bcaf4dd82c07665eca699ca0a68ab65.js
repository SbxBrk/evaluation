
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 extends F1 {

    constructor(a7, a8) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        const v13 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(8);
        const v15 = new Int16Array(v13);
FuzzerInjectionPoint(9);
        new Float64Array(v15);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C5();