
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return 7;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array.toString = f3;
FuzzerInjectionPoint(5);
class C7 extends Uint32Array {

    6 = Uint16Array;

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(8);
        super(2673);
FuzzerInjectionPoint(9);
        super.toSorted();
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C7();