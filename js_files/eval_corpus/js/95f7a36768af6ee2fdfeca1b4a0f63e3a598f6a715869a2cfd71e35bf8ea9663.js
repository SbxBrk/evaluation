
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    Int16Array();
FuzzerInjectionPoint(5);
    return C0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Reflect.toString = f1;
FuzzerInjectionPoint(8);
try { Reflect.defineProperty(C0, Reflect); } catch (e) {}