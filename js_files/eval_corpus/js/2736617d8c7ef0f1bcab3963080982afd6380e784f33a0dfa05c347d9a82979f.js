
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = typeof true;
FuzzerInjectionPoint(4);
        function f5(a6) {
FuzzerInjectionPoint(5);
            const v7 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(6);
            ([626733523,1073741824,1073741824,2,1073741825,11069,8,-927729709]).includes(-16887n, v7);
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function F11(a13, a14, a15) {
FuzzerInjectionPoint(10);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            this.f = v4;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v16 = f5(f5);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
        return v16;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f2();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
    f2();
FuzzerInjectionPoint(20);
    return f1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v19 = f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(25);
function f22(a23, a24) {
FuzzerInjectionPoint(26);
    %OptimizeFunctionOnNextCall(v19);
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