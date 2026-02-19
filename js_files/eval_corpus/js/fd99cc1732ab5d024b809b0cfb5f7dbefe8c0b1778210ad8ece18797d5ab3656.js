
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = constructor(f0);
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
    return C7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v11.find(f0);
FuzzerInjectionPoint(14);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(15);
    ({}).constructor.freeze(a16);
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v21 = constructor();
FuzzerInjectionPoint(19);
f13(v21, f13, v21);