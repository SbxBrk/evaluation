
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = BigUint64Array.name;
FuzzerInjectionPoint(3);
    v2[1];
FuzzerInjectionPoint(4);
    const v4 = [27100,3260,5];
FuzzerInjectionPoint(5);
    const v6 = Array();
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        v6(f1, f7);
FuzzerInjectionPoint(8);
        v4 == f7;
FuzzerInjectionPoint(9);
        return BigUint64Array;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v2.codePointAt();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);