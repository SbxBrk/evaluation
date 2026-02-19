
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    let v2 = -163530867;
FuzzerInjectionPoint(5);
    v2 / v2;
FuzzerInjectionPoint(6);
    const v4 = v2--;
FuzzerInjectionPoint(7);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C9 {

        [C0] = f5;

    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();