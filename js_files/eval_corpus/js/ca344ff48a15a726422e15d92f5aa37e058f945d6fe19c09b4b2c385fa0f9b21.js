
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
        const v8 = !(!(++C4));
FuzzerInjectionPoint(9);
        (-2444n).toLocaleString().substring(v8);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v12 = f5();
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(f0, Symbol.toPrimitive, { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(18);
class C17 extends f0 {

}
FuzzerInjectionPoint(20);
~C17;