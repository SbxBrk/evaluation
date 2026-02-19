
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(1);
FuzzerInjectionPoint(2);
new Uint32Array(72);
FuzzerInjectionPoint(3);
function F9(a11, a12) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    try { new this(-321066.4472580489, this, -321066.4472580489); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F9(-321066.4472580489, -321066.4472580489);
FuzzerInjectionPoint(8);
new F9();
FuzzerInjectionPoint(9);
([-1000000.0,-2.220446049250313e-16,1e-15]).toLocaleString();
FuzzerInjectionPoint(10);
class C18 {

}
FuzzerInjectionPoint(12);
let v19 = new WebAssembly.Memory({ initial: 6, address: 'i32' });