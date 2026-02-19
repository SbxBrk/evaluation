
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 1542698282;
FuzzerInjectionPoint(3);
    const v4 = +v3;
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        v3 &= ("h").charCodeAt(a8);
FuzzerInjectionPoint(6);
        let v11 = ~v4;
FuzzerInjectionPoint(7);
        v11--;
FuzzerInjectionPoint(8);
        const v14 = Math.min(v3, v11);
FuzzerInjectionPoint(9);
        function f15() {
FuzzerInjectionPoint(10);
            return Math;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f15.caller = f15;
FuzzerInjectionPoint(13);
        v14 >>> v14;
FuzzerInjectionPoint(14);
        return f5;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f5(a1, f5(a2, a1, f5), f0);
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0(f0, f0);
FuzzerInjectionPoint(22);