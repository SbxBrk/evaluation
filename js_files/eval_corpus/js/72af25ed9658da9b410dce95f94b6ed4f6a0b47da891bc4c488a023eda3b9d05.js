
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.constructor = Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F1();
FuzzerInjectionPoint(6);
const t5 = v3.constructor;
FuzzerInjectionPoint(7);
t5[Symbol.species] = Array;
FuzzerInjectionPoint(8);