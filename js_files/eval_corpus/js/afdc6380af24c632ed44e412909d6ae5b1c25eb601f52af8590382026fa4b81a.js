
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        Set();
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        const v9 = [536870912,4];
FuzzerInjectionPoint(9);
        Math.exp(Int32Array);
FuzzerInjectionPoint(10);
        function f12(a13) {
FuzzerInjectionPoint(11);
            const v17 = typeof WeakMap === "function";
FuzzerInjectionPoint(12);
            v1.toLocaleString();
FuzzerInjectionPoint(13);
            WeakMap ^ 10000;
FuzzerInjectionPoint(14);
            const t13 = "function";
FuzzerInjectionPoint(15);
            t13[268435439] = v17;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f12();
FuzzerInjectionPoint(18);
        const v21 = f12(Int32Array);
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(20);
        f12(v21);
FuzzerInjectionPoint(21);
        Math.log2(v9);
FuzzerInjectionPoint(22);
        return f8;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f8();
FuzzerInjectionPoint(25);
    f8();
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(27);
    f8();
FuzzerInjectionPoint(28);
    return f4;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v27 = f4();
FuzzerInjectionPoint(31);
f4();
FuzzerInjectionPoint(32);
const v29 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(33);
function f30(a31, a32) {
FuzzerInjectionPoint(34);
    %OptimizeFunctionOnNextCall(v27);
FuzzerInjectionPoint(35);
    v27();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v29.toString = f30;
FuzzerInjectionPoint(38);
class C34 extends Set {

    [v29] = v29;

}