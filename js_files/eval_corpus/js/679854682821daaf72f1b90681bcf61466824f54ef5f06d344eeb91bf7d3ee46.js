
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
        const v9 = [0.6182625505120285,1.5774907729384202e+308,2.220446049250313e-16,2.0,-484.48892638100665,-870.3993465213839,1000000.0,-1.0,2.0,1000000000.0];
FuzzerInjectionPoint(8);
        try { v9(null, v2); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(v2, f4(), F0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);