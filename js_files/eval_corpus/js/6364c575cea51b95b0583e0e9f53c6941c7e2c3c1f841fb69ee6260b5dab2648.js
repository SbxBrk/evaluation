
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        (-4294967295).trunc();
FuzzerInjectionPoint(6);
    } catch(e4) {
FuzzerInjectionPoint(7);
        switch (C0) {

            case e4:
FuzzerInjectionPoint(9);
                C0 %= e4;
FuzzerInjectionPoint(10);
                break;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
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