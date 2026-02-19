
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const t2 = 0.6605149937330983;
FuzzerInjectionPoint(4);
t2.d = C1;
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    class C4 {

        static [Float32Array] = f3;

    }
FuzzerInjectionPoint(9);
    return 0.6605149937330983;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();