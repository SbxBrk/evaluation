
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        delete Int8Array.length;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F5();
FuzzerInjectionPoint(7);
    return Int8Array.bind();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
class C14 extends Int8Array {

}
FuzzerInjectionPoint(14);
f1();