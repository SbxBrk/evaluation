
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = -(-663532.7850352083);
FuzzerInjectionPoint(5);
    v6 ^ v6;
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        BigUint64Array(3916, 3916, a2);
FuzzerInjectionPoint(8);
        return BigUint64Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Math.valueOf = f9;
FuzzerInjectionPoint(11);
    `bigint${Math}b${C4}boolean`;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();