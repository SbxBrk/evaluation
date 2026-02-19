
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 16n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const v4 = !Set;
FuzzerInjectionPoint(6);
        v4 && v4;
FuzzerInjectionPoint(7);
    } catch(e6) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v8 = {

        get f() {
FuzzerInjectionPoint(11);
            return v0;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    try { v8.propertyIsEnumerable(v0); } catch (e) {}
FuzzerInjectionPoint(15);
    return f3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v10 = f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f13(a14, a15) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(22);
    v10();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v12.toString = f13;
FuzzerInjectionPoint(25);
class C17 extends Set {

    [v12] = v12;

}