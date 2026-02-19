
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,187.4896611734166,-1e-15];
FuzzerInjectionPoint(2);
const v3 = new Float64Array(913, 913, 913);
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    const v7 = v3.byteLength;
FuzzerInjectionPoint(5);
    Symbol[v0] /= 913;
FuzzerInjectionPoint(6);
    function F8(a10, a11) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        this.b = a10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F8(v7);
FuzzerInjectionPoint(11);
    return F8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4(Float64Array);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4(v0);
FuzzerInjectionPoint(17);