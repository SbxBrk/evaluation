
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        (10)[("object").substring()];
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            C3.getOwnPropertyDescriptors();
FuzzerInjectionPoint(8);
        } catch(e8) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
    return f4();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();