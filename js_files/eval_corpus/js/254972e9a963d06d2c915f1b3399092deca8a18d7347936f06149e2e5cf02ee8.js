
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return Infinity;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(C1, "length", { get: f2 });
FuzzerInjectionPoint(7);
C1.bind();