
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
    const v10 = v9[188];
FuzzerInjectionPoint(13);
    v10 * v10;
FuzzerInjectionPoint(14);
    function f12(a13) {
FuzzerInjectionPoint(15);
        try { a13.isPrototypeOf(v10); } catch (e) {}
FuzzerInjectionPoint(16);
        a13--;
FuzzerInjectionPoint(17);
        return 504;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { f12(f12); } catch (e) {}
FuzzerInjectionPoint(20);
    let v17;
FuzzerInjectionPoint(21);
    try { v17 = f12(v5); } catch (e) {}
FuzzerInjectionPoint(22);
    return v17;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f6();
FuzzerInjectionPoint(25);
%PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(27);
f6();