
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            v3[v4] &= v3[v4];
FuzzerInjectionPoint(7);
            v3[7] = d8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return F0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);