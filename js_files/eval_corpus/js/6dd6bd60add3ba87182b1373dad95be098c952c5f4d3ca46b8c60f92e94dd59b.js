
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
const v8 = {

    [C3](a5, a6, a7) {
FuzzerInjectionPoint(8);
    },

};