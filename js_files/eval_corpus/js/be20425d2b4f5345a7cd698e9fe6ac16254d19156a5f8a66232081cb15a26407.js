
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(5);
const v4 = constructor(F0, constructor, constructor, F0, F0);
FuzzerInjectionPoint(6);
function F5(a7, a8, a9) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a7.toString().link(a8);
FuzzerInjectionPoint(9);
    this.g = a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new F5(v2);
FuzzerInjectionPoint(12);
const t11 = v12.constructor;
FuzzerInjectionPoint(13);
const v14 = new t11(F5);
FuzzerInjectionPoint(14);
const t13 = v14.g;
FuzzerInjectionPoint(15);
new t13(F0, v4);
FuzzerInjectionPoint(16);