
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 extends f3 {

        #e = BigUint64Array;

    }
FuzzerInjectionPoint(8);
    new C4();
FuzzerInjectionPoint(9);
    let v6;
FuzzerInjectionPoint(10);
    try { v6 = new C4(); } catch (e) {}
FuzzerInjectionPoint(11);
    return v6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0));