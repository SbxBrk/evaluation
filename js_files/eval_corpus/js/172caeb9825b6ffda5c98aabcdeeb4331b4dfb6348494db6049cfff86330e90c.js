
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f5(a6, a7) {
FuzzerInjectionPoint(6);
        return a1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = new Promise(f5);
FuzzerInjectionPoint(9);
    const v10 = v9.constructor;
FuzzerInjectionPoint(10);
    v10.then = f2;
FuzzerInjectionPoint(11);
    v10.resolve();
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
function f13() {
FuzzerInjectionPoint(16);
    return v12;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f14(a15) {
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
Object.defineProperty(v12, "then", { configurable: true, enumerable: true, get: f13, set: f14 });
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0(f0);
FuzzerInjectionPoint(25);