
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
const v4 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(6);
Object.defineProperty(C1, v4, { writable: true, value: C0 });
FuzzerInjectionPoint(7);
v4.blink();