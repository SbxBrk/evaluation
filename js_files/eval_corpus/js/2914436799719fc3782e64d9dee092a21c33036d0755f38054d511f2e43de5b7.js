
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.6405319602933918,NaN,-535055.9386198472,0.7714972101244434];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 of v0) {
FuzzerInjectionPoint(4);
        [,v3];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v5 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(13);
    v5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v8.toString = f9;
FuzzerInjectionPoint(16);
class C13 extends Set {

    [v8] = v8;

}