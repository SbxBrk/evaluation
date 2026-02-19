
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2.prototype = a2;
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 extends f4 {

        #p(a7) {
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    new C5();
FuzzerInjectionPoint(11);
    let v9;
FuzzerInjectionPoint(12);
    try { v9 = new C5(); } catch (e) {}
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0);