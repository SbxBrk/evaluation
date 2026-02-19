
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5--;
FuzzerInjectionPoint(4);
    this.d = a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F2(Int32Array, 9);
FuzzerInjectionPoint(7);
const t6 = v7.constructor;
FuzzerInjectionPoint(8);
new t6();
FuzzerInjectionPoint(9);
({}).constructor.assign(v7, Int32Array);
FuzzerInjectionPoint(10);