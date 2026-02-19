
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = Array(4096);
FuzzerInjectionPoint(4);
    v8.fill();
FuzzerInjectionPoint(5);
    JSON.stringify([3567,3567,v8]);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);