
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Date, Symbol.toPrimitive, { value: Date });
FuzzerInjectionPoint(2);
class C3 extends Date {

}
FuzzerInjectionPoint(4);
const v4 = new C3(C3);
FuzzerInjectionPoint(5);
v4.valueOf = Symbol;
FuzzerInjectionPoint(6);
v4.toJSON();