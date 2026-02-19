
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { (-4294967296).map(F0, F0, F0); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F0();
FuzzerInjectionPoint(6);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        const v13 = new SharedArrayBuffer(3, { maxByteLength: 3366820015 });
FuzzerInjectionPoint(9);
        const v15 = new Int8Array(v13);
FuzzerInjectionPoint(10);
        const v16 = {};
FuzzerInjectionPoint(11);
        new Int8Array(v15);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v18 = new C5();
FuzzerInjectionPoint(15);
const v19 = v18.constructor;
FuzzerInjectionPoint(16);
new v19(v19, F0, v19, v4);