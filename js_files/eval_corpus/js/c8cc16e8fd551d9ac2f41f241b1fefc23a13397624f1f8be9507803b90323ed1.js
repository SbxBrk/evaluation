
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new Uint16Array(Array, a3);
FuzzerInjectionPoint(4);
    const v9 = v8.byteOffset;
FuzzerInjectionPoint(5);
    const v11 = Array(4096);
FuzzerInjectionPoint(6);
    v11.fill(v9);
FuzzerInjectionPoint(7);
    JSON.stringify([3567,3567,v11]);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1(F1, Array, Array, F1);
FuzzerInjectionPoint(10);