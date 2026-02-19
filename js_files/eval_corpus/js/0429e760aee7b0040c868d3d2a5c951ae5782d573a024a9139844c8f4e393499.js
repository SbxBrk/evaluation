
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /8s/mvsgi;
FuzzerInjectionPoint(2);
class C4 extends v2.constructor {

}
FuzzerInjectionPoint(4);
new C4();
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        "function" >>> (F8 * 9);
FuzzerInjectionPoint(11);
    } catch(e16) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v17 = [f6,f6,f6];
FuzzerInjectionPoint(14);
    v17.keys();
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(20);
f6(v2);