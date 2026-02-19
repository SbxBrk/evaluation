
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    valueOf(a3) {
FuzzerInjectionPoint(5);
        super.toString();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v5 = new C1();
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    v5.valueOf(f6, f6, v5);
FuzzerInjectionPoint(11);
    return f6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f6();
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();