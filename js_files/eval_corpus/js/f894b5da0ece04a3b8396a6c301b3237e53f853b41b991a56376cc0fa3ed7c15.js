
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a7.arguments = a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
async function* f8(a9, a10) {
FuzzerInjectionPoint(9);
    return a9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f8();
FuzzerInjectionPoint(12);
const v12 = new F4("getInt8", F0);
FuzzerInjectionPoint(13);
const t12 = v12.constructor;
FuzzerInjectionPoint(14);
new t12(WeakSet, v11);
FuzzerInjectionPoint(15);
%PrepareFunctionForOptimization(f8);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
class C16 {

}