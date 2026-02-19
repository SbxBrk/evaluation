
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint8Array {

    6;

}
FuzzerInjectionPoint(4);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
    function F4(a6) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = new C2(4096);
FuzzerInjectionPoint(9);
    new Float32Array(F4, ...v8, 4096);
FuzzerInjectionPoint(10);
}