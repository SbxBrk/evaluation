
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = [-24747,-12,-9007199254740991,29035,-128,3,-1560485267,1000,257];
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    a11 in a10;
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v7.every(f8);
FuzzerInjectionPoint(9);
    } catch(e14) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8(F5, F5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(15);
function f16() {
FuzzerInjectionPoint(16);
    function f17(a18) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f8(62718, Uint8ClampedArray);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C20 {

}
FuzzerInjectionPoint(22);
f16();
FuzzerInjectionPoint(23);
new C20();