
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(129);
FuzzerInjectionPoint(2);
for (const v3 of v2) {
FuzzerInjectionPoint(3);
    const v7 = ("zxk").constructor.fromCharCode(129);
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    try { C8(v7); } catch (e) {}
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}