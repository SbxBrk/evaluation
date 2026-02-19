
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = -324372176n === -324372176n;
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return ({}).isPrototypeOf(v6);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f7();
FuzzerInjectionPoint(7);
    const v13 = new Float32Array(129);
FuzzerInjectionPoint(8);
    const v14 = v13[58];
FuzzerInjectionPoint(9);
    new Uint16Array(v14 >= v14);
FuzzerInjectionPoint(10);
    return Uint16Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = f1();
FuzzerInjectionPoint(13);
const v18 = f1(v17, v17, Uint16Array);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(f1, v17, v18);
FuzzerInjectionPoint(16);