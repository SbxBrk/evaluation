
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        const t3 = this.console.trace;
FuzzerInjectionPoint(5);
        t3(0.10639923888142999);
FuzzerInjectionPoint(6);
        return F1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new Promise(f5);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1(0.10639923888142999);
FuzzerInjectionPoint(11);