
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.length;
FuzzerInjectionPoint(4);
    class C4 {

    }
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        const v8 = { b: C4 };
FuzzerInjectionPoint(8);
        return C4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v3 || v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();