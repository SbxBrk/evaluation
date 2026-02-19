
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
v2.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    Float64Array.from(v2);
FuzzerInjectionPoint(7);
    return Float64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Reflect.toString = f4;
FuzzerInjectionPoint(10);
try { Reflect.defineProperty(C3, Reflect); } catch (e) {}