
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8ClampedArray[127];
FuzzerInjectionPoint(2);
4.0 * 65537;
FuzzerInjectionPoint(3);
class C13 {

    static #f = C13;

}
FuzzerInjectionPoint(6);
try { C13(); } catch (e) {}
FuzzerInjectionPoint(7);
const v15 = new C13();
FuzzerInjectionPoint(8);
v15?.constructor;
FuzzerInjectionPoint(9);
constructor(constructor).performance.measureMemory();