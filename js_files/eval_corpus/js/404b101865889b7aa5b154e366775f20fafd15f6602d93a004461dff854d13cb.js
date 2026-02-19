
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [0.7425041267180799];

}
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
C1.__proto__ = SharedArrayBuffer;
FuzzerInjectionPoint(6);
C1[Symbol.species];