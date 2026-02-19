
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1734;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        v0 ^= 1073741824;
FuzzerInjectionPoint(7);
        let v5 = 1073741824;
FuzzerInjectionPoint(8);
        const v6 = ++v5;
FuzzerInjectionPoint(9);
        v6 >> v6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3.constructor = f4;
FuzzerInjectionPoint(12);
    const t11 = f3.constructor;
FuzzerInjectionPoint(13);
    t11();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2.apply();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);