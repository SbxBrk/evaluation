
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v7 = this.console;
FuzzerInjectionPoint(4);
        v7.trace(f4, v7);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(f4);
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(9);
        const v13 = DataView(ArrayBuffer);
FuzzerInjectionPoint(10);
        try { v13.getUint32(); } catch (e) {}
FuzzerInjectionPoint(11);
        return f10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return undefined;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v15 = f0.toString();
FuzzerInjectionPoint(16);
v15.replace(v15, f0);
FuzzerInjectionPoint(17);