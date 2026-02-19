
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    const v9 = [257,257,9007199254740990,-44921,-128,-1583088825,1000,-36072,16,-36434];
FuzzerInjectionPoint(6);
    return v9 != v9[257];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(F1, Symbol.toPrimitive, { enumerable: true, value: f5 });
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8Array, "useGrouping", { value: F1 });
FuzzerInjectionPoint(10);
(4).toLocaleString(undefined, Uint8Array);
FuzzerInjectionPoint(11);