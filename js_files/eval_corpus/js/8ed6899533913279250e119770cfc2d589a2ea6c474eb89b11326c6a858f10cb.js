
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
class C5 {

}
FuzzerInjectionPoint(4);
BigUint64Array.__proto__ = C5;
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    const v8 = {};
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f10(a11) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(v8, 65536, { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();