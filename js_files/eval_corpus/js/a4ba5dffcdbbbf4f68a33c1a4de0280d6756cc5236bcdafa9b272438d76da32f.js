
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\11/msgiy;
FuzzerInjectionPoint(2);
Object.defineProperty(v0, Symbol.unscopables, { value: v0 });
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return f3();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v0, "c", { configurable: true, get: f3 });
FuzzerInjectionPoint(7);
with (v0) {
FuzzerInjectionPoint(8);
    const v5 = [-648946389,-268435456,-2147483648,-5,1024,27825,-1024,22535];
FuzzerInjectionPoint(9);
    function f6(a7) {
FuzzerInjectionPoint(10);
        c = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(11);
        return v0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v5.toString = f6;
FuzzerInjectionPoint(14);
    try { v5.toString(); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);