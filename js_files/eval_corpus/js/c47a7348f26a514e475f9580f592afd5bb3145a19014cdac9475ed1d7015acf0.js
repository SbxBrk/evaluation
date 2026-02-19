
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = (0).Intl;
FuzzerInjectionPoint(3);
    v3.NumberFormat;
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(Array, "type", { configurable: true, get: f2 });
FuzzerInjectionPoint(7);
const v5 = Array();
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    return Worker(Worker, Array);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f9(a10) {
FuzzerInjectionPoint(12);
    try { a10.concat(); } catch (e) {}
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(v5, 1, { enumerable: true, get: f6, set: f9 });
FuzzerInjectionPoint(16);
v5[1] = v5;
FuzzerInjectionPoint(17);