
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        try { constructor.selectRange(constructor, this, constructor, a4, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = new C1(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(9);
const v8 = new C1(v7, v7);
FuzzerInjectionPoint(10);
new C1(v8, C1);