
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f1;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f4() {
FuzzerInjectionPoint(7);
            const v6 = new Map();
FuzzerInjectionPoint(8);
            v6.set();
FuzzerInjectionPoint(9);
            f3(f3, ...v6, ...v6);
FuzzerInjectionPoint(10);
            return f4;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const t11 = f4();
FuzzerInjectionPoint(13);
        t11();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    f1(f1);
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
const v14 = f0();
FuzzerInjectionPoint(21);
const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f17(a18, a19) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(24);
    v14();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v16.toString = f17;
FuzzerInjectionPoint(27);
class C21 extends Set {

    [v16] = v16;

}