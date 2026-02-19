
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const t1 = constructor().load;
FuzzerInjectionPoint(3);
    const v4 = t1();
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try { v5 = v4(); } catch (e) {}
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return f6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = [];
FuzzerInjectionPoint(10);
    class C9 extends Set {

        constructor(a11, a12, a13, a14) {
FuzzerInjectionPoint(12);
            super(v7);
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return v5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();