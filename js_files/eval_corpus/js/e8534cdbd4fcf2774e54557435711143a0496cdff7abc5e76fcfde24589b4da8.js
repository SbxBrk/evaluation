
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [Math,Math,Math];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v2, 3, { configurable: true, enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(9);
    v2.includes();
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Math.valueOf = f1;
FuzzerInjectionPoint(13);
Math.log10(Math);
FuzzerInjectionPoint(14);