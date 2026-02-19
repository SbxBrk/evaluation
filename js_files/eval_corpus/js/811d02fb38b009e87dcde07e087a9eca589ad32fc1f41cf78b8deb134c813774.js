
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return -64366 ^ a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return f5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5[Symbol.iterator] = f1;
FuzzerInjectionPoint(8);
const v8 = [-1000000000.0,5.0,1.0,-Infinity,0.0,0.32442801593851056];
FuzzerInjectionPoint(9);
function f9(a10, a11) {
FuzzerInjectionPoint(10);
    try { f5(a10, ...v8, ...f5); } catch (e) {}
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9(f9(Symbol, f9), -64366);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);