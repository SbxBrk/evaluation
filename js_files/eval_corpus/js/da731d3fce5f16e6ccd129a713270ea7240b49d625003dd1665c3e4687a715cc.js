
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = new Uint16Array();
FuzzerInjectionPoint(4);
        function f4(a5) {
FuzzerInjectionPoint(5);
            return a5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        class C6 extends f4 {

            static c;

        }
FuzzerInjectionPoint(10);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(11);
            v3[Symbol.asyncIterator];
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    return Uint16Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();