
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    function f6(a7) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    BigInt64Array.toString = f6;
FuzzerInjectionPoint(8);
    WeakSet.toString = f6;
FuzzerInjectionPoint(9);
    ([-268435456,WeakSet,WeakSet,[2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]]).toLocaleString().split(BigInt64Array);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(F0, Symbol.toPrimitive, { writable: true, configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(12);
const v20 = {

    [F0](a17, a18, a19) {
FuzzerInjectionPoint(14);
    },

};