
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,2147483649,-9,0,-51548,46239,536870889,-1968460750];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function F5() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C7 extends F5 {

        #e;

    }
FuzzerInjectionPoint(9);
    function f8() {
FuzzerInjectionPoint(10);
        return a3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v9 = f8();
FuzzerInjectionPoint(13);
    const v10 = -Infinity;
FuzzerInjectionPoint(14);
    function f11() {
FuzzerInjectionPoint(15);
        return v9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(f11, Symbol, { value: v10 });
FuzzerInjectionPoint(18);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f13(v0);
FuzzerInjectionPoint(21);
    function f18() {
FuzzerInjectionPoint(22);
        return v9;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f18.valueOf();
FuzzerInjectionPoint(25);
    function f20() {
FuzzerInjectionPoint(26);
        return f1;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f20();
FuzzerInjectionPoint(29);
    function f22(a23, a24, a25) {
FuzzerInjectionPoint(30);
        return a3;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    return f22;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f1(f1, f1, f1);
FuzzerInjectionPoint(35);
f1();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(37);
f1();