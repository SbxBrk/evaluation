
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C7 extends F1 {

    constructor(a9, a10) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        const v11 = %WasmStruct();
FuzzerInjectionPoint(8);
        try { ("m").search(v11); } catch (e) {}
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C7();