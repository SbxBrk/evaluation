
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return 0.698669097608863;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(C1, Symbol.toPrimitive, { value: f2 });
FuzzerInjectionPoint(7);
C1.__defineGetter__(C1, C1);