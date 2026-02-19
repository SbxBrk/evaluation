
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Int16Array(1401);
FuzzerInjectionPoint(3);
    const v5 = v4[281];
FuzzerInjectionPoint(4);
    const t3 = [257,257,9007199254740990,-44921,-128,-1583088825,1000,-36072,16,-36434];
FuzzerInjectionPoint(5);
    t3[257] = v5;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
    v7();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v9.toString = f10;
FuzzerInjectionPoint(16);
class C14 extends Set {

    [v9] = v9;

}