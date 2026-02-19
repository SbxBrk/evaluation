
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        return "c";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new F1(F1, "c", F1);
FuzzerInjectionPoint(9);
constructor(v11, v11, "c", F1, v11).parseInt(v11, 13);
FuzzerInjectionPoint(10);