
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array();
FuzzerInjectionPoint(2);
v3.__proto__ = Uint32Array;
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    Int8Array.from(v3);
FuzzerInjectionPoint(7);
    return f5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Reflect.toString = f5;
FuzzerInjectionPoint(10);
try { Reflect.defineProperty(C4, Reflect); } catch (e) {}