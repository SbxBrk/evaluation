
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function F5(a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = new Int16Array();
FuzzerInjectionPoint(7);
    v10.filter(F5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0(F0, F0, F0);
FuzzerInjectionPoint(10);