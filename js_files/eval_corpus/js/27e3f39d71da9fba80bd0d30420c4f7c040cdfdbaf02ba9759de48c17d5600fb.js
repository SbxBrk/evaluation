
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = ("p")[0];
FuzzerInjectionPoint(4);
        v3 == v3;
FuzzerInjectionPoint(5);
        v3.charCodeAt();
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v9 = f0.prototype;
FuzzerInjectionPoint(14);
const v10 = v9.constructor;
FuzzerInjectionPoint(15);
v10(v10, v9);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);