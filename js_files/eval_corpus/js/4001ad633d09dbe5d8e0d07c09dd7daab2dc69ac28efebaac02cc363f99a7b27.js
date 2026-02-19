
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
const v4 = new Uint8Array();
FuzzerInjectionPoint(3);
function F5() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f7(a8) {
FuzzerInjectionPoint(6);
        Reflect.apply(v4.slice, v2, Int16Array, Reflect);
FuzzerInjectionPoint(7);
        return f7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    f7(v4);
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(12);
    f7(f7);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F5();
FuzzerInjectionPoint(15);