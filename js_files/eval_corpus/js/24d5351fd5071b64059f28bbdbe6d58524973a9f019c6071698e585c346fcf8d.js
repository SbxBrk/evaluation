
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint32Array >> Int16Array;
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    const v6 = [536870912,4];
FuzzerInjectionPoint(6);
    ("c")[v2];
FuzzerInjectionPoint(7);
    const v8 = v6.toSorted();
FuzzerInjectionPoint(8);
    for (let [i19, i20] = (() => {
FuzzerInjectionPoint(9);
            class C10 {

            }
FuzzerInjectionPoint(11);
            C10.length = C10;
FuzzerInjectionPoint(12);
            function f11(a12) {
FuzzerInjectionPoint(13);
                return {};
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            f11();
FuzzerInjectionPoint(16);
            let v15;
FuzzerInjectionPoint(17);
            try { v15 = f11(); } catch (e) {}
FuzzerInjectionPoint(18);
            v15[0] = v15;
FuzzerInjectionPoint(19);
            f11();
FuzzerInjectionPoint(20);
            let v17 = 10;
FuzzerInjectionPoint(21);
            v17--;
FuzzerInjectionPoint(22);
            return [0, v8];
FuzzerInjectionPoint(23);
        })();

        i19;

        ) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return C3;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
f5();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(32);
f5();