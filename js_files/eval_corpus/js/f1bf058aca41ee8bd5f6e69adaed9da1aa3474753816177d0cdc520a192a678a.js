
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(256);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return BigUint64Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v7;
FuzzerInjectionPoint(7);
    try { v7 = new f6(); } catch (e) {}
FuzzerInjectionPoint(8);
    v7.g = v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
new Float64Array(v2);
FuzzerInjectionPoint(15);