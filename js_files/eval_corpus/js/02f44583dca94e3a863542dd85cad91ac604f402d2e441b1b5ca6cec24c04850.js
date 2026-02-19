
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
            const v11 = 128 ** ("-767161113" >> "-767161113");
FuzzerInjectionPoint(5);
            class C12 {

            }
FuzzerInjectionPoint(7);
            function f13() {
FuzzerInjectionPoint(8);
                return a6;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v14 = { __proto__: C12, c: f13, d: v11 };
FuzzerInjectionPoint(11);
            return f4;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f4();
FuzzerInjectionPoint(14);
        const v16 = f4(this, a2, a2);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
        v16(a2, a2, v16());
FuzzerInjectionPoint(17);
        %OptimizeMaglevOnNextCall(v16);
FuzzerInjectionPoint(18);
        v16(a2, a2, f4);
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
const v20 = new C0();
FuzzerInjectionPoint(22);
v20.m();
FuzzerInjectionPoint(23);
class C22 extends C0 {

}
FuzzerInjectionPoint(25);
const v23 = new C22();
FuzzerInjectionPoint(26);
v23.m(C22);