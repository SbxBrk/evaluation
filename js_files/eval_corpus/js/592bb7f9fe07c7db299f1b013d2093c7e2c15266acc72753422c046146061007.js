
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function F3() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function F5(a7) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v10 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(10);
    new Float32Array(F5, ...v10);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
for (let v12 = 0; v12 < 10; v12++) {
FuzzerInjectionPoint(13);
    new F3();
FuzzerInjectionPoint(14);
}