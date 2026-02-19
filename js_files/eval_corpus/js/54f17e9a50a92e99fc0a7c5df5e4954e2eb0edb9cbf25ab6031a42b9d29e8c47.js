
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = -324372176n === -324372176n;
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
        ({}).isPrototypeOf(v7);
FuzzerInjectionPoint(5);
        return v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f8();
FuzzerInjectionPoint(8);
    const v14 = new Float32Array(129);
FuzzerInjectionPoint(9);
    const v17 = new Uint16Array("e" >= v14[58]);
FuzzerInjectionPoint(10);
    return v17;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, f2(f2, f2, "e"), f2);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);