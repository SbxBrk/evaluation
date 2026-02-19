
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f14() {
FuzzerInjectionPoint(2);
    const v20 = {

        set a(a17) {
FuzzerInjectionPoint(4);
            eval();
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return "p";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f22() {
FuzzerInjectionPoint(10);
    const v23 = [536870912,4];
FuzzerInjectionPoint(11);
    Object.defineProperty(v23, 7, { configurable: true, enumerable: true, value: v23 });
FuzzerInjectionPoint(12);
    for (let [i29, i30] = (() => {
FuzzerInjectionPoint(13);
            const v26 = new BigInt64Array();
FuzzerInjectionPoint(14);
            return v26;
FuzzerInjectionPoint(15);
            return [0, 10];
FuzzerInjectionPoint(16);
        })();

        (() => {
FuzzerInjectionPoint(18);
            i30 !== i30;
FuzzerInjectionPoint(19);
            function f32() {
FuzzerInjectionPoint(20);
                return Uint32Array;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            const v34 = f32.constructor;
FuzzerInjectionPoint(23);
            try { v34(v23); } catch (e) {}
FuzzerInjectionPoint(24);
            return i29;
FuzzerInjectionPoint(25);
        })();

        ) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f22.apply();
FuzzerInjectionPoint(30);
f22();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(32);
f22();