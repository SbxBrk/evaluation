
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v5 = new Int32Array(C0);
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6[Symbol.species] = Float64Array;
FuzzerInjectionPoint(10);
v5.constructor = f6;
FuzzerInjectionPoint(11);
v5.slice();