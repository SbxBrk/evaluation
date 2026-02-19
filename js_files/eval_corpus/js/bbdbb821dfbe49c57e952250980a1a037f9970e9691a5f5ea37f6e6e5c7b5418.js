
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f3(a4) {
FuzzerInjectionPoint(7);
        return f3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3.e = f3;
FuzzerInjectionPoint(10);
    Object.defineProperty(v1, "a", { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v5 = f0.apply(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
function f7() {
FuzzerInjectionPoint(15);
    return v5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
gc();
FuzzerInjectionPoint(18);
Math.valueOf = f7;
FuzzerInjectionPoint(19);
function f12(a13, a14) {
FuzzerInjectionPoint(20);
    return v5;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
Math[Symbol] = f12;
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);