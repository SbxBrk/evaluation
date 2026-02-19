
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [55201,6];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.a = a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F1(v0, v0, F1, v0);
FuzzerInjectionPoint(7);
const v8 = v7.constructor;
FuzzerInjectionPoint(8);
const v9 = [v0,F1,v0,v7];
FuzzerInjectionPoint(9);
const v10 = v9[3];
FuzzerInjectionPoint(10);
function f11() {
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f12() {
FuzzerInjectionPoint(14);
    for (const v13 in v10) {
FuzzerInjectionPoint(15);
        f11.hasOwnProperty(v13);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v15 = f12();
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);
const v17 = /(\b)/dvi;
FuzzerInjectionPoint(22);
function f18(a19, a20) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(24);
    f12();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v17.toString = f18;
FuzzerInjectionPoint(27);
class C22 extends v8 {

    [v17] = v17;

}