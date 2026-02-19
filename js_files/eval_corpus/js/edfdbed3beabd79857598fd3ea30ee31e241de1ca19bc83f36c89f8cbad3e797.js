
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1 || v1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F3() {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v5 = new F3();
FuzzerInjectionPoint(9);
    const v6 = new F3();
FuzzerInjectionPoint(10);
    function f7() {
FuzzerInjectionPoint(11);
        return v5;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v9 = /[]ia*b|c/mugy;
FuzzerInjectionPoint(14);
    class C10 extends f7 {

        [-15311];

        valueOf(a12, a13, a14, a15) {
FuzzerInjectionPoint(17);
            const v16 = { apply: f7 };
FuzzerInjectionPoint(18);
            return v6;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v19 = new Uint32Array(v6);
FuzzerInjectionPoint(22);
    try { Uint32Array(v9); } catch (e) {}
FuzzerInjectionPoint(23);
    function f21() {
FuzzerInjectionPoint(24);
        BigUint64Array.from(F3);
FuzzerInjectionPoint(25);
        return BigUint64Array.findIndex(v19);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return BigUint64Array;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();