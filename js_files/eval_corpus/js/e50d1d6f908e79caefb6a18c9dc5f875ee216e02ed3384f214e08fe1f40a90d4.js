
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return ([2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425]).toLocaleString();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Symbol.toString = f1;
FuzzerInjectionPoint(5);
Float64Array.constructor = Symbol;
FuzzerInjectionPoint(6);
const v5 = Float64Array.constructor;
FuzzerInjectionPoint(7);
const v6 = v5(v5);
FuzzerInjectionPoint(8);
function f7(a8) {
FuzzerInjectionPoint(9);
    return this.console.trace();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7(v6);
FuzzerInjectionPoint(12);