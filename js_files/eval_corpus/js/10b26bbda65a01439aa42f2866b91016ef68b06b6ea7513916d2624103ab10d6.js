
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1(a3) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f4(a5, a6) {
FuzzerInjectionPoint(5);
        return F1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
        const v12 = Array();
FuzzerInjectionPoint(9);
        const v13 = v12.toString();
FuzzerInjectionPoint(10);
        v13.endsWith(v0);
FuzzerInjectionPoint(11);
        v12.find(f4);
FuzzerInjectionPoint(12);
        return v13;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f7();
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(17);
    f7();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F1();
FuzzerInjectionPoint(20);
new F1();
FuzzerInjectionPoint(21);