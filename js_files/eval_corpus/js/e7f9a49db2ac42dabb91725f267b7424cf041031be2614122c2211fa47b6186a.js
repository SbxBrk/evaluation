
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = constructor(constructor, constructor);
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C7 extends f6 {

        #e = BigUint64Array;

    }
FuzzerInjectionPoint(9);
    new C7();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v11.find(f0);