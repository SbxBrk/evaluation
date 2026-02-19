
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 129;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array.toString = f1;
FuzzerInjectionPoint(5);
Uint32Array.toString = f1;
FuzzerInjectionPoint(6);
class C7 extends Uint32Array {

    [Uint16Array] = Uint32Array;

    6 = Uint16Array;

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(10);
        super(2673);
FuzzerInjectionPoint(11);
        super.toSorted();
FuzzerInjectionPoint(12);
    }

    9 = Uint32Array;

}
FuzzerInjectionPoint(15);
new C7(C7, Uint32Array, Uint32Array);