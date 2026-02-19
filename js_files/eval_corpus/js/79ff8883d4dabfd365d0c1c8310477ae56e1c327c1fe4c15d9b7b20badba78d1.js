
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    const v8 = ~v7;
FuzzerInjectionPoint(5);
    v8 | v8;
FuzzerInjectionPoint(6);
    10 != 10;
FuzzerInjectionPoint(7);
    let v12 = 1024;
FuzzerInjectionPoint(8);
    v12--;
FuzzerInjectionPoint(9);
    v12--;
FuzzerInjectionPoint(10);
    function f15(a16) {
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(f3, BigUint64Array, BigUint64Array);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);