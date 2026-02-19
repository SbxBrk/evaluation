
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435440];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    return a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    return Infinity.toPrecision(Infinity);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(12);
class C13 extends F2 {

    [f6] = v1;

}