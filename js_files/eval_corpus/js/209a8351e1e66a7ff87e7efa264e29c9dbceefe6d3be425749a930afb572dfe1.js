
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.10639923888142999;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f5(a6, a7) {
FuzzerInjectionPoint(5);
        --v0;
FuzzerInjectionPoint(6);
        Math.acos(v0);
FuzzerInjectionPoint(7);
        return Math;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new Promise(f5);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F1(v0, F1);
FuzzerInjectionPoint(12);