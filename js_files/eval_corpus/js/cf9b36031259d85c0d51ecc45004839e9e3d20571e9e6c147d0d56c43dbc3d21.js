
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v9 = new SharedArrayBuffer(C0, { maxByteLength: 3387603160 });
FuzzerInjectionPoint(6);
    const v11 = new Int8Array(v9);
FuzzerInjectionPoint(7);
    const v12 = { ...v11 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1(C0, F1, F1);