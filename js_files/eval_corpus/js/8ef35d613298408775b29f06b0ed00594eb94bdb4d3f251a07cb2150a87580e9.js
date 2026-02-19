
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    arguments[1073741824] = Int32Array;
FuzzerInjectionPoint(5);
    Object.defineProperty(arguments, "callee", { writable: true, enumerable: true, value: C0 });
FuzzerInjectionPoint(6);
    return C0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();