
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [];
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v12 = f8(f0, f0, f0);
FuzzerInjectionPoint(10);
    let v13 = f8();
FuzzerInjectionPoint(11);
    const v18 = {

        ["-2057276655"](a16) {
FuzzerInjectionPoint(13);
            ({"b":v13,"c":a16,} = this);
FuzzerInjectionPoint(14);
            f8(-19990, 268435456, v12);
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    Object.defineProperty(v18, Symbol.iterator, { enumerable: true, value: f4 });
FuzzerInjectionPoint(18);
    try { f4(-19990, WeakMap, ...v1, ...v18); } catch (e) {}
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();