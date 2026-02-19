
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = {

    valueOf(a4, a5) {
FuzzerInjectionPoint(6);
        Object.defineProperty(undefined, "c", { writable: true, get: f1, set: f1 });
FuzzerInjectionPoint(7);
        return undefined;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
function f7() {
FuzzerInjectionPoint(11);
    function f9(a10) {
FuzzerInjectionPoint(12);
        Object.defineProperty(Float64Array, 7, { configurable: true, value: a10-- });
FuzzerInjectionPoint(13);
        return Float64Array;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { f9(v6); } catch (e) {}
FuzzerInjectionPoint(16);
    f9();
FuzzerInjectionPoint(17);
    return Float64Array;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f7();
FuzzerInjectionPoint(20);
%PrepareFunctionForOptimization(f7);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(22);
f7();