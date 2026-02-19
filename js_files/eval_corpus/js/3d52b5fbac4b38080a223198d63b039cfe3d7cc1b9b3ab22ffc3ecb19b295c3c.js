
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425];
FuzzerInjectionPoint(3);
    v2.length = 0;
FuzzerInjectionPoint(4);
    return v2.toLocaleString();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Symbol.toString = f1;
FuzzerInjectionPoint(7);
Float64Array.constructor = Symbol;
FuzzerInjectionPoint(8);
const v6 = Float64Array.constructor;
FuzzerInjectionPoint(9);
const v7 = v6(v6);
FuzzerInjectionPoint(10);
function f8(a9) {
FuzzerInjectionPoint(11);
    const v11 = this.console;
FuzzerInjectionPoint(12);
    v11.trace(v11);
FuzzerInjectionPoint(13);
    return Symbol;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8(v7);
FuzzerInjectionPoint(16);