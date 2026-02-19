
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            constructor &&= Uint8ClampedArray;
FuzzerInjectionPoint(5);
        } catch(e6) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2(constructor, Uint8ClampedArray);