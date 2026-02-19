
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v2 = 0;
FuzzerInjectionPoint(6);
    while ((() => {
FuzzerInjectionPoint(7);
            const v4 = v2 < 30271;
FuzzerInjectionPoint(8);
            !v4;
FuzzerInjectionPoint(9);
            return v4;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
        v2++;

    }
FuzzerInjectionPoint(13);
    const v8 = new WeakMap();
FuzzerInjectionPoint(14);
    const v9 = v8.delete(v8);

    class C10 {

        268435440 = v9;

        static [WeakMap] = v8;

    }
FuzzerInjectionPoint(19);
    function f11(a12) {
FuzzerInjectionPoint(20);
        return f11;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v8;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();