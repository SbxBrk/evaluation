
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    Object.defineProperty(v1, 7, { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
    function f2(a3) {
FuzzerInjectionPoint(5);
        a3.fill();
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f2(v1); } catch (e) {}
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0.apply(f0);
FuzzerInjectionPoint(12);