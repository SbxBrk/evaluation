
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const t2 = 13;
FuzzerInjectionPoint(4);
        t2.b = ((undefined ^ undefined) / (-4294967297 & undefined)) << undefined;
FuzzerInjectionPoint(5);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(6);
        return a4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    return f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Uint32Array.toString = f2;
FuzzerInjectionPoint(12);
class C16 extends BigInt64Array {

    [Uint32Array];

}
FuzzerInjectionPoint(15);
C16.constructor = f2;
FuzzerInjectionPoint(16);
const v17 = C16.constructor;
FuzzerInjectionPoint(17);
v17(v17, Uint32Array, Uint32Array, Uint32Array, BigInt64Array);