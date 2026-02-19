
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = v2.byteLength;
FuzzerInjectionPoint(4);
    function F6(a8, a9) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        a8++;
FuzzerInjectionPoint(7);
        a8--;
FuzzerInjectionPoint(8);
        this.b = a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = new F6(v5);
FuzzerInjectionPoint(11);
    const v13 = v12.constructor;
FuzzerInjectionPoint(12);
    new v13(1954452214n);
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(1954452214n);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);