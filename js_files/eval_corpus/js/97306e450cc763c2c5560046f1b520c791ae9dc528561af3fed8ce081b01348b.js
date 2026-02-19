
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a7;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new F4(4.0, 2.0);
FuzzerInjectionPoint(6);
new F4(4.0, -447.26600510221795);
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
    const v11 = new F4(2.0, 2.0);
FuzzerInjectionPoint(9);
    v8[2147483647] = f10;
FuzzerInjectionPoint(10);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(11);
        v11.toString = Symbol;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(18);
f10();
FuzzerInjectionPoint(19);