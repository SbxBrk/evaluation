
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,1e-15,7.968931802167254e+307];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return 5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const v6 = [-Infinity,-436968.42712132214,465215.97075660736,1e-15,820494.9876573517,-2.0,1e-15,1000000000.0,2.6731213014568684];
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return { ...v0, [f7]: v6 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(11);
const v11 = f7();
FuzzerInjectionPoint(12);
const v12 = f7();
FuzzerInjectionPoint(13);
function f13() {
FuzzerInjectionPoint(14);
    return f7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v12[Symbol.toPrimitive] = f13;
FuzzerInjectionPoint(17);
function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    try { this.hasOwnProperty(a17); } catch (e) {}
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F15(v11);
FuzzerInjectionPoint(22);
new F15(v12);
FuzzerInjectionPoint(23);