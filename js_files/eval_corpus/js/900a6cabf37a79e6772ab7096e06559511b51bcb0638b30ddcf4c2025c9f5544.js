
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new Uint16Array(a5, a6, a4);
FuzzerInjectionPoint(4);
    const v9 = v8.byteOffset;
FuzzerInjectionPoint(5);
    const v11 = Array(4096);
FuzzerInjectionPoint(6);
    v11[450] = F1;
FuzzerInjectionPoint(7);
    v11.fill(v9);
FuzzerInjectionPoint(8);
    JSON.stringify([3567,3567,v11]);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1();
FuzzerInjectionPoint(11);