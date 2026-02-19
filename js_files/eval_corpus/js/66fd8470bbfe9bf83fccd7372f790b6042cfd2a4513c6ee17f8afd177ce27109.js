
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function F2() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        class C6 {

            static h = v0;

        }
FuzzerInjectionPoint(9);
        return C6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F2();
FuzzerInjectionPoint(15);
new F2();