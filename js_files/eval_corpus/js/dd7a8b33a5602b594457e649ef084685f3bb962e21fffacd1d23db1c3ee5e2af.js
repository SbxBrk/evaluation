
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint32Array >> Int16Array;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [536870912,4];
FuzzerInjectionPoint(4);
    const v7 = ("c")[v2][0];
FuzzerInjectionPoint(5);
    const v8 = v5.toSorted();
FuzzerInjectionPoint(6);
    for (let [i15, i16] = (() => {
FuzzerInjectionPoint(7);
            class C10 {

            }
FuzzerInjectionPoint(9);
            C10.length = C10;
FuzzerInjectionPoint(10);
            function f11(a12) {
FuzzerInjectionPoint(11);
                return v7;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            const v13 = f11?.constructor;
FuzzerInjectionPoint(14);
            try { new v13(v5); } catch (e) {}
FuzzerInjectionPoint(15);
            return [0, v8];
FuzzerInjectionPoint(16);
        })();

        i15;

        ) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v7;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();