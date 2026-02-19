
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    gc();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
class C7 {

    static [Uint8Array];

}