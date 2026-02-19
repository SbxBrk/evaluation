
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C4 extends f3 {

        }
FuzzerInjectionPoint(8);
        v2 **= 523265216;
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            C4.compile();
FuzzerInjectionPoint(11);
        } catch(e6) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();