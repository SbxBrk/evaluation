
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Math.abs(5);
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        Object.defineProperty(512, 4, { writable: true, enumerable: true, set: f5 });
FuzzerInjectionPoint(8);
    } catch(e7) {
FuzzerInjectionPoint(9);
        v4.dotAll = v4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);