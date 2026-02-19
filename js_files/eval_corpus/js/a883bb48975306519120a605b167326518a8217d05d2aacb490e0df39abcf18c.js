
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = { a: -4294967295, a: "53587" };
FuzzerInjectionPoint(3);
    const v4 = [536870912,4];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f5.prototype.constructor();
FuzzerInjectionPoint(7);
    Object.defineProperty(v4, "valueOf", { configurable: true, get: f5 });
FuzzerInjectionPoint(8);
    const v8 = v3.a;
FuzzerInjectionPoint(9);
    v8 + v8;
FuzzerInjectionPoint(10);
    for (let [i13, i14] = (() => {
FuzzerInjectionPoint(11);
            0 >>> 0;
FuzzerInjectionPoint(12);
            return [15, 0];
FuzzerInjectionPoint(13);
        })();

        (() => {
FuzzerInjectionPoint(15);
            const v15 = i13 % i14;
FuzzerInjectionPoint(16);
            i13 !== v15;
FuzzerInjectionPoint(17);
            return v15;
FuzzerInjectionPoint(18);
        })();

        ) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const t22 = f0();
FuzzerInjectionPoint(24);
const t23 = t22();
FuzzerInjectionPoint(25);
t23();
FuzzerInjectionPoint(26);
const v24 = f0();
FuzzerInjectionPoint(27);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f27(a28, a29) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(30);
    v24();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v26.toString = f27;
FuzzerInjectionPoint(33);
class C31 extends Set {

    [v26] = v26;

}