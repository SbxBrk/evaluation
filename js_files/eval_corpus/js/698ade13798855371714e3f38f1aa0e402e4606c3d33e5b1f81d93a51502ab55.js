
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = constructor();
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Array(57534);
FuzzerInjectionPoint(7);
    class C10 extends f6 {

        #e = BigUint64Array;

    }
FuzzerInjectionPoint(10);
    new C10();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v14.find(f0);