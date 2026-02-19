
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    Reflect.value = "number";
FuzzerInjectionPoint(5);
    Reflect.defineProperty(Float32Array, -65536, Reflect);
FuzzerInjectionPoint(6);
    return Reflect;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C2.toString = f3;
FuzzerInjectionPoint(9);
try { C2.toString(f3, f3); } catch (e) {}