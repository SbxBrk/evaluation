
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v9 = [536870912,268435441,4294967295,-65535,268435441,-65535,10];
FuzzerInjectionPoint(2);
function f10() {
FuzzerInjectionPoint(3);
    with (/\11/msgiy) {
FuzzerInjectionPoint(4);
        function F14() {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            --v9;
FuzzerInjectionPoint(7);
            if (!(!(Int8Array instanceof Int16Array))) {
FuzzerInjectionPoint(8);
                function F19(a21, a22, a23) {
FuzzerInjectionPoint(9);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                F19(undefined);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        new F14();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f10();
FuzzerInjectionPoint(18);
f10();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);