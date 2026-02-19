
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-773.041602262257,1000.0,-0.15768322599961593,-1000000000.0,-8.105915971358863,NaN,6.456553127049116,1000000000000.0];
FuzzerInjectionPoint(2);
const v2 = Math.acosh(Math);
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
        let v10;
FuzzerInjectionPoint(6);
        try { v10 = ("55855").repeat(v2); } catch (e) {}
FuzzerInjectionPoint(7);
        v0[3626054135] >>>= v9;
FuzzerInjectionPoint(8);
        v10.slice(v10);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f5(1, f5);
FuzzerInjectionPoint(13);
const v13 = v12(v0, 1, v0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(v13, f5, v12);
FuzzerInjectionPoint(16);