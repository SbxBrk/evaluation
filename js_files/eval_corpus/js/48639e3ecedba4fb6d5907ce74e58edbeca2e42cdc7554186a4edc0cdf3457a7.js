
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = /eSK/dvg;
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    `7wIRI${F0}symbol${v2}127${F0}padEnd`;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(14);
    v5();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v8.toString = f9;
FuzzerInjectionPoint(17);
class C13 extends Set {

    [v8] = v8;

}