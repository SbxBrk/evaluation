
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new ArrayBuffer("1", { maxByteLength: 3064346285 });
FuzzerInjectionPoint(4);
    const v10 = new Uint8Array(v8);
FuzzerInjectionPoint(5);
    v10.reverse();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1(F1, F1);
FuzzerInjectionPoint(8);