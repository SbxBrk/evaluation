
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.d = Int32Array;
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a5--;
FuzzerInjectionPoint(5);
    this.d = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = new F2(Int32Array, 9);
FuzzerInjectionPoint(8);
const v8 = v7.constructor;
FuzzerInjectionPoint(9);
new v8(9, v8, 9, 9, v7);
FuzzerInjectionPoint(10);
({}).constructor.assign(v7, Int32Array);
FuzzerInjectionPoint(11);