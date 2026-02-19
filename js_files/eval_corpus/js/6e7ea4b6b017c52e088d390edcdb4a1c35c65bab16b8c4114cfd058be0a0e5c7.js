
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
        let v9;
FuzzerInjectionPoint(6);
        try { v9 = BigInt.asIntN(10, f4); } catch (e) {}
FuzzerInjectionPoint(7);
        function f10(a11) {
FuzzerInjectionPoint(8);
            return a11;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        class C12 extends f10 {

            512 = v9;

        }
FuzzerInjectionPoint(13);
        return BigInt;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f4(f4, a1, a1);
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0());
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(f0);