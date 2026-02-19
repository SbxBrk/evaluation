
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
        return "53587";
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v4, "valueOf", { configurable: true, get: f5 });
FuzzerInjectionPoint(8);
    const v6 = v3.a;
FuzzerInjectionPoint(9);
    v6 + v6;
FuzzerInjectionPoint(10);
    for (let i10 = 15, i11 = 0;

        (() => {
FuzzerInjectionPoint(12);
            const v12 = i10 % i11;
FuzzerInjectionPoint(13);
            i10 !== v12;
FuzzerInjectionPoint(14);
            return v12;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v19 = f0();
FuzzerInjectionPoint(22);
const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f22(a23, a24) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v19);
FuzzerInjectionPoint(25);
    v19();
FuzzerInjectionPoint(26);
    return a23;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v21.toString = f22;
FuzzerInjectionPoint(29);
class C26 extends Set {

    [v21] = v21;

}