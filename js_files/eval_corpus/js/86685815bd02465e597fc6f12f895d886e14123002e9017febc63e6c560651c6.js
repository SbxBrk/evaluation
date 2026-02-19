
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            return f1;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v6 = Array(Array);
FuzzerInjectionPoint(7);
        const v7 = { __proto__: v6 };
FuzzerInjectionPoint(8);
        f4(v6);
FuzzerInjectionPoint(9);
        Object.defineProperty([-128,2038265685,9,-3], 4294967295, { enumerable: true, set: eval });
FuzzerInjectionPoint(10);
        Math.cbrt(f3);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f13() {
FuzzerInjectionPoint(13);
        const v14 = new f3();
FuzzerInjectionPoint(14);
        const t13 = v14.constructor;
FuzzerInjectionPoint(15);
        t13(f3);
FuzzerInjectionPoint(16);
        return v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f13();
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(20);
    f13();
FuzzerInjectionPoint(21);
    return f1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v19 = f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(26);
function f22(a23, a24) {
FuzzerInjectionPoint(27);
    v19();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v21.toString = f22;
FuzzerInjectionPoint(30);
class C26 extends Set {

    [v21] = v21;

}