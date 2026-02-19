
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
let v6 = f4();
FuzzerInjectionPoint(8);
Object.defineProperty(v6, "toString", { writable: true, configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(9);
function f7() {
FuzzerInjectionPoint(10);
    -(v6--);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);