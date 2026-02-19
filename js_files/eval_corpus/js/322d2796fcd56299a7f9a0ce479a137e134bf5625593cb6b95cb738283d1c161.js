
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v4 = v1.byteLength;
FuzzerInjectionPoint(4);
    function F5(a7, a8) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        try { this(a7); } catch (e) {}
FuzzerInjectionPoint(7);
        this.b = a7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F5(v4);
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v12);
FuzzerInjectionPoint(16);