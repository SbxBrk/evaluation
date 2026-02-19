
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = 536870889n + 536870889n;
FuzzerInjectionPoint(3);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        a10(Uint32Array, v5);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = {};
FuzzerInjectionPoint(8);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v16.find(f0);
FuzzerInjectionPoint(12);