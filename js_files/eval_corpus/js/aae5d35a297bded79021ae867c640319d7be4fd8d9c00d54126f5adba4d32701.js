
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function F3() {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C5 extends F3 {

        }
FuzzerInjectionPoint(8);
        const v7 = 3690 >> C5;
FuzzerInjectionPoint(9);
        do {
FuzzerInjectionPoint(10);
        } while (v7 < 5)
FuzzerInjectionPoint(11);
        return a1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return ([24679,-904628645,-1073741824,256,12,-9,-3,127,2]).every(f2);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();