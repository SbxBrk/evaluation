
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return 1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 extends Date {

    constructor(a7, a8, a9) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        ArrayBuffer.toString = f0;
FuzzerInjectionPoint(8);
        const v12 = new ArrayBuffer(171);
FuzzerInjectionPoint(9);
        v12.slice(ArrayBuffer, a7);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C5(12);