
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = 16;
FuzzerInjectionPoint(3);
    t1[1] ^= 65535;
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
            -Date;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { f7(); } catch (e) {}
FuzzerInjectionPoint(11);
    class C11 {

        static #e = Date;

        constructor(a13, a14) {
FuzzerInjectionPoint(14);
            try { this.p(); } catch (e) {}
FuzzerInjectionPoint(15);
        }

        p(a17, a18) {
FuzzerInjectionPoint(17);
            Date.#e;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C11();
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v21 = f0();
FuzzerInjectionPoint(24);
f0(v21, v21, v21);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(v21, v21, f0);