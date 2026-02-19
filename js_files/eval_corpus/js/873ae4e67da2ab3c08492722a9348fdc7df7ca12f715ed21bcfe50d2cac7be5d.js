
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = ("-1024").constructor;
FuzzerInjectionPoint(4);
    const v10 = v9.fromCharCode(a7);
FuzzerInjectionPoint(5);
    v9.fromCharCode(1, 2393, F2).replace(v10);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2();
FuzzerInjectionPoint(8);