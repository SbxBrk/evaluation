
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [536870912,4];
FuzzerInjectionPoint(5);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(6);
            class C5 {

            }
FuzzerInjectionPoint(8);
            const v6 = C5?.constructor;
FuzzerInjectionPoint(9);
            try { new v6(Float32Array); } catch (e) {}
FuzzerInjectionPoint(10);
            function f8(a9) {
FuzzerInjectionPoint(11);
                return f8;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            try { f8(); } catch (e) {}
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        (() => {
FuzzerInjectionPoint(17);
            i12 - i12;
FuzzerInjectionPoint(18);
            i13++;
FuzzerInjectionPoint(19);
            i13 && i13;
FuzzerInjectionPoint(20);
            function f17() {
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            return i12;
FuzzerInjectionPoint(23);
        })();

        ) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v22 = v3[7];
FuzzerInjectionPoint(27);
    v22 ?? v22;
FuzzerInjectionPoint(28);
    v22 ?? v22;
FuzzerInjectionPoint(29);
    v22 ?? v22;
FuzzerInjectionPoint(30);
    return C1;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(35);
f2();