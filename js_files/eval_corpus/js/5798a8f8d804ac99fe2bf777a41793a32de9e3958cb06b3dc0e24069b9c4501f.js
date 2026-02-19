
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    this.slice = "-9007199254740990";
FuzzerInjectionPoint(3);
    try { this.slice(a3, f2, f2, this); } catch (e) {}
FuzzerInjectionPoint(4);
    return this;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f2("byteLength", "byteLength", "-9007199254740990");
FuzzerInjectionPoint(7);
v8.slice = "byteLength";
FuzzerInjectionPoint(8);
const v9 = f2(f2, f2, f2);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v8, v8, v9);
FuzzerInjectionPoint(11);