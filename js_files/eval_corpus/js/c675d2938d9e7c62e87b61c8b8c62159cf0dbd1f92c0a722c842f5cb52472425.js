
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-773.041602262257,1000.0,-0.15768322599961593,-1000000000.0,-8.105915971358863,NaN,6.456553127049116,1000000000000.0];
FuzzerInjectionPoint(2);
const v2 = Math.acosh();
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
        v9++;
FuzzerInjectionPoint(6);
        let v11;
FuzzerInjectionPoint(7);
        try { v11 = ("55855").repeat(v2); } catch (e) {}
FuzzerInjectionPoint(8);
        v0[3626054135] >>>= v9;
FuzzerInjectionPoint(9);
        v11.slice(v11);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f5(1, f5);
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);