
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1(a3) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.b = a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = new F1(F1);
FuzzerInjectionPoint(9);
v4.ma = v4;
FuzzerInjectionPoint(10);
const v5 = { ...v4 };
FuzzerInjectionPoint(11);
function f6() {
FuzzerInjectionPoint(12);
    const v8 = {

        ...v5,

        get b() {
FuzzerInjectionPoint(15);
            return f0;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v8;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C9 extends f6 {

}
FuzzerInjectionPoint(22);
const v10 = new C9();
FuzzerInjectionPoint(23);
v10.d = v10;
FuzzerInjectionPoint(24);
const v12 = ({}).constructor;
FuzzerInjectionPoint(25);
v12.defineProperties(v12, v10);