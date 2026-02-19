
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,7,2001324426,-10,51484737,127];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const v5 = a4[179];
FuzzerInjectionPoint(6);
            v5[5] = v5;
FuzzerInjectionPoint(7);
            return v0;
FuzzerInjectionPoint(8);
        } catch(e6) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return -4294967295;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(-4294967295);
FuzzerInjectionPoint(13);
    return -4294967295;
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
FuzzerInjectionPoint(19);