
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F5(a7, a8) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v11 = new BigInt64Array(128);
FuzzerInjectionPoint(5);
        const v12 = v11[7];
FuzzerInjectionPoint(6);
        function f13(a14, a15) {
FuzzerInjectionPoint(7);
            v12.toString();
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        this.g = Map;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    new F5();
FuzzerInjectionPoint(12);
    return F5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v18 = f0();
FuzzerInjectionPoint(15);
const v19 = f0(f0, v18, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v19, v18, v18);
FuzzerInjectionPoint(18);