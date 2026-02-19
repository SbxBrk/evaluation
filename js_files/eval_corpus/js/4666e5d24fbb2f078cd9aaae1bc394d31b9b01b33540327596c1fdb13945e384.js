
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v9 = this.constructor;
FuzzerInjectionPoint(6);
        v9.g = v9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new F4();
FuzzerInjectionPoint(9);
    for (const v11 in F4) {
FuzzerInjectionPoint(10);
        v1.hasOwnProperty(v11);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f2(v1);
FuzzerInjectionPoint(15);
f2(v13);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v13);
FuzzerInjectionPoint(18);