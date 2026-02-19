
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [512,9];
FuzzerInjectionPoint(3);
    v1[1] = v1;
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Math.valueOf = f3;
FuzzerInjectionPoint(8);
    const v4 = Math.round(Math);
FuzzerInjectionPoint(9);
    function F5(a7, a8) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new F5(v4);
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);