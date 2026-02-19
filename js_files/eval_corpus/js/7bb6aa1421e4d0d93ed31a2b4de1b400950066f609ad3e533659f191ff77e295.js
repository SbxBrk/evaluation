
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v4 = new BigUint64Array(3916);
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    v4[185];
FuzzerInjectionPoint(6);
    function f11(a12) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Uint16Array.toString = f11;
FuzzerInjectionPoint(9);
    let v13 = 16;
FuzzerInjectionPoint(10);
    v13--;
FuzzerInjectionPoint(11);
    class C15 {

        static [512] = v13;

        #d;

    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();