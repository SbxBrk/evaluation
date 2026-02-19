
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        ~a3;
FuzzerInjectionPoint(4);
        return -2.0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(-2.0);
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new Date(-2.0);
FuzzerInjectionPoint(10);
v10.setHours();
FuzzerInjectionPoint(11);
v10.getYear();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);