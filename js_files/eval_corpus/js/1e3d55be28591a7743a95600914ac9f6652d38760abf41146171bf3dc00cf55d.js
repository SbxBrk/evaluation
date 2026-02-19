
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static h = "4cLB";

    static set h(a4) {
FuzzerInjectionPoint(4);
    }

    static ["2147483647"] = "4cLB";

}
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    function f6(a7) {
FuzzerInjectionPoint(9);
        [1 + BigInt64Array];
FuzzerInjectionPoint(10);
        return f6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f6(f6);
FuzzerInjectionPoint(13);
    return f6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();