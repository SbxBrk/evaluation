
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return F0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        Math.expm1(f5);
FuzzerInjectionPoint(9);
        return v7.forEach(f5);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    f6();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);