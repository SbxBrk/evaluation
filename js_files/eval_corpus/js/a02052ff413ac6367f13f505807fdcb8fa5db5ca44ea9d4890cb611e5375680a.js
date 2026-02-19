
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = {

    valueOf(a3, a4) {
FuzzerInjectionPoint(6);
        Object.defineProperty(undefined, "c", { writable: true, get: f0, set: f0 });
FuzzerInjectionPoint(7);
        return a3;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    const v9 = new Float64Array(504);
FuzzerInjectionPoint(12);
    v9[188];
FuzzerInjectionPoint(13);
    function f11(a12) {
FuzzerInjectionPoint(14);
        a12--;
FuzzerInjectionPoint(15);
        return f6;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    try { f11(v5); } catch (e) {}
FuzzerInjectionPoint(18);
    return f11(Float64Array);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
%PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(23);
f6();