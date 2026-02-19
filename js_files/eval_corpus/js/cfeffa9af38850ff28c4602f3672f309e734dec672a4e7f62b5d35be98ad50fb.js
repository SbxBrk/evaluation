
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(5);
new F2(4096, ...v7, 4096);
FuzzerInjectionPoint(6);
class C10 {

    static [1.5554632819502635e+308] = 1.5554632819502635e+308;

}