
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
    a7.caller = a7;
FuzzerInjectionPoint(7);
    a7.arguments = a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
async function* f8(a9, a10) {
FuzzerInjectionPoint(10);
    return "getInt8";
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f8();
FuzzerInjectionPoint(13);
const v12 = new F4("getInt8", F0);
FuzzerInjectionPoint(14);
const t13 = v12.constructor;
FuzzerInjectionPoint(15);
const v14 = new t13(WeakSet, v11);
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f8);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(18);
f8(v14, F4);
FuzzerInjectionPoint(19);