
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.entries();
FuzzerInjectionPoint(4);
    v3.next();
FuzzerInjectionPoint(5);
    v3[v1] = v1;
FuzzerInjectionPoint(6);
    v3.next(Set);
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(14);
    v6();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v8.toString = f9;
FuzzerInjectionPoint(17);
class C13 extends Set {

    [v8] = v8;

}