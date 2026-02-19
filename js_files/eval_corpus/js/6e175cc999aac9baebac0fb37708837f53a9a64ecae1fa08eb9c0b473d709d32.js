
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    0.49564533636201014 != 0.49564533636201014;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(11);
    v4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v7.toString = f8;
FuzzerInjectionPoint(14);
class C12 extends Set {

    [v7] = v7;

}
FuzzerInjectionPoint(17);
const v13 = {};
FuzzerInjectionPoint(18);
const v15 = (13n).constructor;
FuzzerInjectionPoint(19);
try { v15.asIntN(v13, v0); } catch (e) {}