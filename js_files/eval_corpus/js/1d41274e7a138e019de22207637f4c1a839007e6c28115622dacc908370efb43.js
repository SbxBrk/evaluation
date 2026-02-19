
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1542698282;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    let v7 = ~a6;
FuzzerInjectionPoint(5);
    v7--;
FuzzerInjectionPoint(6);
    const v10 = Math.min(v0, v7);
FuzzerInjectionPoint(7);
    function f11() {
FuzzerInjectionPoint(8);
        return Math;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f11.caller = f11;
FuzzerInjectionPoint(11);
    v10 >>> v10;
FuzzerInjectionPoint(12);
    return Math;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3(v0, BigUint64Array, v0);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);