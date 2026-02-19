
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    delete Int8Array.length;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F0();
FuzzerInjectionPoint(6);
Int8Array.bind(Int8Array, v7, Int8Array, Int8Array);
FuzzerInjectionPoint(7);