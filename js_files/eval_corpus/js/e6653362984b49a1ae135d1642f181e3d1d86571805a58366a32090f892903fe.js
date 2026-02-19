
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v6;
FuzzerInjectionPoint(3);
    try { v6 = BigInt.asIntN(6, f1); } catch (e) {}
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return BigInt;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C9 extends f7 {

        512 = v6;

    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(6, 6, 6);
FuzzerInjectionPoint(13);
const v11 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v11, 6, 6);